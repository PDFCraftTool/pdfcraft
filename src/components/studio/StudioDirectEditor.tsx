'use client';

import React, { useEffect, useRef, useState } from 'react';
import { withBasePath } from '@/lib/utils/path';

interface StudioDirectEditorProps {
  file: Blob;
  name: string;
  locale: string;
  onSave: (blob: Blob | null) => void;
  onClose: () => void;
}

/** Hosts the existing direct editor while keeping Studio's document in memory. */
export function StudioDirectEditor({ file, name, locale, onSave, onClose }: StudioDirectEditorProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const onMessage = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== iframeRef.current?.contentWindow) return;
      const { type, bytes, message } = event.data || {};
      if (type === 'PDFCRAFT_EDITOR_READY') {
        try {
          const buffer = await file.arrayBuffer();
          if (!cancelled) iframeRef.current?.contentWindow?.postMessage(
            { type: 'PDFCRAFT_LOAD_PDF', payload: { name, buffer } }, window.location.origin
          );
        } catch {
          setError('Could not open the PDF in the editor.');
        }
      } else if (type === 'PDFCRAFT_LOADED_SUCCESS') {
        setReady(true);
      } else if (type === 'PDFCRAFT_LOAD_ERROR') {
        setError(message || 'Could not open the PDF in the editor.');
      } else if (type === 'PDFCRAFT_SAVE_SUCCESS') {
        if (bytes === null) onSave(null);
        else if (bytes instanceof Uint8Array && bytes.byteLength > 0) {
          onSave(new Blob([new Uint8Array(bytes).buffer], { type: 'application/pdf' }));
        } else setError('The editor did not return a valid PDF.');
      } else if (type === 'PDFCRAFT_EXIT_EDITOR') {
        onClose();
      }
    };
    window.addEventListener('message', onMessage);
    return () => { cancelled = true; window.removeEventListener('message', onMessage); };
  }, [file, name, onSave, onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Direct PDF editor" className="fixed inset-0 z-[100] bg-background">
      {error && <div role="alert" className="absolute z-10 m-4 rounded bg-red-100 p-3 text-red-900">{error} <button onClick={onClose}>Close</button></div>}
      {!ready && !error && <div className="absolute inset-0 grid place-items-center pointer-events-none">Loading editor…</div>}
      <iframe ref={iframeRef} title="Direct PDF editor" className="h-full w-full border-0" src={withBasePath(`/direct-pdf-editor/index.html?host=studio&lang=${encodeURIComponent(locale)}`)} />
    </div>
  );
}
