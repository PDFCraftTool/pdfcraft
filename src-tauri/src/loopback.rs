//! Loopback asset server, one per user.
//!
//! Production builds serve the frontend over `http://127.0.0.1:<port>` instead of the
//! `tauri://` custom protocol, so that the page is a secure context and the
//! cross-origin isolation headers (needed by `SharedArrayBuffer`, hence by the
//! LibreOffice WASM tools) take effect.
//!
//! The loopback interface is shared by every user of the machine. On a multi-session
//! host (Windows Server with Remote Desktop Services, Citrix, AVD, a Linux box with
//! several graphical sessions...) a fixed port such as 9527 means:
//!
//! * the second user cannot bind it, and would load the *first* user's server;
//!   their window breaks as soon as the first user closes PDFCraft;
//! * the page origin, hence everything the frontend stores (signatures, workflows,
//!   projects, favorites, settings), depends on who launched PDFCraft first;
//! * a process of another user that listens on the port first is loaded with the IPC
//!   rights of the `main` window (`read_file` / `write_file` on any path).
//!
//! So this module:
//!
//! 1. binds the listener itself, before the window exists, and serves *that* socket:
//!    the window can only ever load a server owned by this process;
//! 2. picks a port that is stable for a given user (persisted next to the webview
//!    data, derived from the per-user data path on first run), so that two users
//!    rarely collide and a user keeps the same origin from one launch to the next;
//! 3. grants the IPC capability to that single origin at runtime, instead of a fixed
//!    list of ports in `capabilities/default.json`.

use std::io::{Error, ErrorKind};
use std::net::{Ipv4Addr, TcpListener};
use std::path::Path;

use tauri::{AppHandle, Manager, Runtime};

/// Ports used before the per-user port existed. An install that already has webview
/// data tries them first, in the same order as before, so that it keeps its origin
/// and therefore its stored data.
const LEGACY_PORTS: std::ops::RangeInclusive<u16> = 9527..=9536;

/// Range of per-user ports: below the Windows (49152+) and Linux (32768+) ephemeral
/// ranges, so outgoing connections do not take them.
const USER_PORT_MIN: u16 = 20000;
const USER_PORT_COUNT: u16 = 10000;

/// How many ports of the per-user range are tried before asking the OS for any port.
const PROBE_LIMIT: u16 = 64;

/// File, in the per-user data directory, that remembers the port assigned to this user.
const PORT_FILE: &str = "loopback-port";

/// Capability granted to the loopback origin, with the permissions of
/// `capabilities/default.json`.
const CAPABILITY_TEMPLATE: &str = include_str!("../capabilities/default.json");

/// A bound loopback listener, and whether its port is the one this user keeps.
pub struct Bound {
    pub listener: TcpListener,
    pub port: u16,
    /// `false` when the user's own port was taken and a temporary one is used: the page
    /// then has another origin for this run, so it does not see its stored data.
    pub stable: bool,
}

fn bind(port: u16) -> Option<TcpListener> {
    TcpListener::bind((Ipv4Addr::LOCALHOST, port)).ok()
}

/// FNV-1a, so the derived port does not depend on the Rust version (unlike `DefaultHasher`).
fn fnv1a(bytes: &[u8]) -> u32 {
    bytes.iter().fold(0x811c_9dc5u32, |hash, &b| {
        (hash ^ u32::from(b)).wrapping_mul(0x0100_0193)
    })
}

/// The `n`-th port of the per-user range, starting from the one derived from `seed`.
fn user_port(seed: &Path, n: u16) -> u16 {
    let base = (fnv1a(seed.to_string_lossy().as_bytes()) % u32::from(USER_PORT_COUNT)) as u16;
    USER_PORT_MIN + (base + n) % USER_PORT_COUNT
}

/// Binds the loopback listener for the user whose webview data lives in `data_dir`.
///
/// `has_legacy_data` tells whether this install already ran with the fixed ports.
pub fn bind_for_user(data_dir: &Path, has_legacy_data: bool) -> std::io::Result<Bound> {
    let port_file = data_dir.join(PORT_FILE);
    let stored = std::fs::read_to_string(&port_file)
        .ok()
        .and_then(|s| s.trim().parse::<u16>().ok())
        .filter(|&p| p != 0);

    let persist = |port: u16| {
        if std::fs::create_dir_all(data_dir).is_ok() {
            let _ = std::fs::write(&port_file, port.to_string());
        }
    };

    if let Some(port) = stored {
        if let Some(listener) = bind(port) {
            return Ok(Bound { listener, port, stable: true });
        }
    } else {
        // First run with this version: assign the user's port once and keep it.
        let legacy = has_legacy_data.then(|| LEGACY_PORTS).into_iter().flatten();
        let fresh = (0..PROBE_LIMIT).map(|n| user_port(data_dir, n));
        for port in legacy.chain(fresh) {
            if let Some(listener) = bind(port) {
                persist(port);
                return Ok(Bound { listener, port, stable: true });
            }
        }
    }

    // The user's port is in use (another user, or another program, holds it): take a
    // temporary port for this run only, never someone else's server.
    let fallback = (1..PROBE_LIMIT)
        .map(|n| user_port(data_dir, n))
        .find_map(bind)
        .map_or_else(|| TcpListener::bind((Ipv4Addr::LOCALHOST, 0)), Ok)?;
    let port = fallback.local_addr()?.port();
    Ok(Bound { listener: fallback, port, stable: false })
}

/// Grants the `main` window's permissions to `http://127.0.0.1:<port>` only.
pub fn grant_capability<R: Runtime>(app: &AppHandle<R>, port: u16) -> tauri::Result<()> {
    let mut capability: serde_json::Value = serde_json::from_str(CAPABILITY_TEMPLATE.trim_start_matches('\u{feff}'))
        .map_err(|e| Error::new(ErrorKind::InvalidData, e))?;
    capability["identifier"] = "loopback".into();
    capability["description"] = "Permissions of the main window, for its loopback origin".into();
    capability["local"] = false.into();
    capability["remote"] = serde_json::json!({ "urls": [format!("http://127.0.0.1:{port}")] });
    if let Some(obj) = capability.as_object_mut() {
        obj.remove("$schema");
    }
    app.add_capability(capability.to_string())
}

/// Serves the app's assets on `listener`, with the cross-origin isolation headers.
pub fn serve<R: Runtime>(app: &AppHandle<R>, listener: TcpListener) -> std::io::Result<()> {
    let server = tiny_http::Server::from_listener(listener, None)
        .map_err(|e| Error::new(ErrorKind::Other, e.to_string()))?;
    let resolver = app.asset_resolver();

    std::thread::Builder::new()
        .name("pdfcraft-loopback".into())
        .spawn(move || {
            for req in server.incoming_requests() {
                let path = req
                    .url()
                    .split(['?', '#'])
                    .next()
                    .unwrap_or("/")
                    .to_string();

                let Some(asset) = resolver.get(path) else {
                    let _ = req.respond(tiny_http::Response::empty(404));
                    continue;
                };

                let mut headers = vec![
                    ("Content-Type", asset.mime_type),
                    ("Cache-Control", "no-cache".into()),
                    // `app.security.headers` only applies to the custom protocol.
                    ("Cross-Origin-Opener-Policy", "same-origin".into()),
                    ("Cross-Origin-Embedder-Policy", "require-corp".into()),
                    ("Cross-Origin-Resource-Policy", "cross-origin".into()),
                ];
                if let Some(csp) = asset.csp_header {
                    headers.push(("Content-Security-Policy", csp));
                }

                let mut response = tiny_http::Response::from_data(asset.bytes);
                for (name, value) in headers {
                    if let Ok(h) = tiny_http::Header::from_bytes(name.as_bytes(), value.as_bytes()) {
                        response.add_header(h);
                    }
                }
                let _ = req.respond(response);
            }
        })?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn user_port_is_stable_and_in_range() {
        let a = Path::new(r"C:\Users\alice\AppData\Local\com.pdfcraft.app");
        let b = Path::new(r"C:\Users\bob\AppData\Local\com.pdfcraft.app");
        assert_eq!(user_port(a, 0), user_port(a, 0));
        assert_ne!(user_port(a, 0), user_port(b, 0));
        for n in 0..PROBE_LIMIT {
            let p = user_port(a, n);
            assert!((USER_PORT_MIN..USER_PORT_MIN + USER_PORT_COUNT).contains(&p));
        }
    }

    fn temp_dir(name: &str) -> std::path::PathBuf {
        let dir = std::env::temp_dir().join(format!("pdfcraft-loopback-test-{name}-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        dir
    }

    #[test]
    fn port_is_persisted_and_reused() {
        let dir = temp_dir("persist");
        let first = bind_for_user(&dir, false).unwrap();
        assert!(first.stable);
        let port = first.port;
        drop(first);
        let again = bind_for_user(&dir, false).unwrap();
        assert_eq!(again.port, port);
        assert!(again.stable);
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn busy_port_gives_a_temporary_one_we_own() {
        let dir = temp_dir("busy");
        let first = bind_for_user(&dir, false).unwrap();
        // Same user, port still held (another session or another program).
        let second = bind_for_user(&dir, false).unwrap();
        assert_ne!(second.port, first.port);
        assert!(!second.stable);
        // The stored port did not change.
        drop(second);
        drop(first);
        assert_eq!(bind_for_user(&dir, false).unwrap().stable, true);
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn capability_template_parses() {
        let v: serde_json::Value =
            serde_json::from_str(CAPABILITY_TEMPLATE.trim_start_matches('\u{feff}')).unwrap();
        assert!(v["permissions"].as_array().is_some_and(|p| !p.is_empty()));
    }
}
