import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

// Run the editor's real placement helpers and pointer handlers
// without starting its WASM engine.
const source = readFileSync(resolve('public/direct-pdf-editor/app.js'), 'utf8');
const between = (from: string, to: string) => {
  const start = source.indexOf(from);
  const end = source.indexOf(to, start);
  if (start < 0 || end < 0) throw new Error(`Not found: ${from}`);
  return source.slice(start, end);
};
const script = [
  between('const rotRad =', 'const objRectView ='),
  between('function stagePointHandlers()', 'function resizedBounds('),
  'stagePointHandlers();',
].join('\n');

const ZOOM = 2;
const PAGE_HEIGHT = 800;

describe('moving a text box that is still being typed', () => {
  let win: Window & typeof globalThis;
  let strip: HTMLElement;
  let wrap: HTMLElement;
  let geom: { x: number; yTop: number; width: number; size: number };

  const fire = (target: EventTarget, type: string, clientX: number, clientY: number) => {
    const event = new win.MouseEvent(type, { clientX, clientY, bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event;
  };

  beforeEach(() => {
    const frame = document.createElement('iframe');
    document.body.append(frame);
    win = frame.contentWindow as Window & typeof globalThis;
    const doc = frame.contentDocument!;
    doc.body.innerHTML = `<div id="pageWrap"><canvas id="page"></canvas><div id="overlay">
      <div class="editor"></div><div class="edit-chrome">
      <div class="edit-move"></div><div class="obj-handle para-handle"></div>
      <div class="obj-handle rot-handle"></div></div></div></div>`;
    strip = doc.querySelector('.edit-move')!;
    wrap = doc.querySelector('.editor')!;
    geom = { x: 100, yTop: 600, width: 300, size: 14 };
    runInNewContext(script, {
      $: (id: string) => doc.getElementById(id),
      document: doc,
      window: win,
      state: { zoom: ZOOM, tool: 'addText', paragraphs: [], editing: { para: null, newGeom: geom, el: wrap } },
      P: () => ({ pageHeight: PAGE_HEIGHT }),
      liveBlockMove: null,
      collectSmartTargets: () => [],
      smartSnap: (_box: unknown, dx: number, dy: number) => ({ dx, dy, gv: null, gh: null }),
      showSmartGuides: () => {},
      clearSmartGuides: () => {},
      drawOverlay: () => {},
      updateChrome: () => {},
      updateHoverCursor: () => {},
    });
  });

  afterEach(() => { document.body.innerHTML = ''; });

  it('follows the pointer and keeps the dropped position', () => {
    fire(strip, 'mousedown', 300, 400);
    fire(win, 'mousemove', 340, 460);
    expect([wrap.style.left, wrap.style.top]).toEqual(['240px', '460px']);
    fire(win, 'mouseup', 340, 460);
    expect(geom).toEqual({ x: 120, yTop: 570, width: 300, size: 14 });
  });

  it('continues from the dropped position on a second drag', () => {
    for (let i = 0; i < 2; i++) {
      fire(strip, 'mousedown', 300, 400);
      fire(win, 'mousemove', 320, 400);
      fire(win, 'mouseup', 320, 400);
    }
    expect(geom.x).toBe(120);
  });

  it.each(['.edit-move', '.para-handle', '.rot-handle'])('keeps the keyboard focus in the text when %s is pressed', (handle) => {
    const target = strip.ownerDocument.querySelector(handle)!;
    expect(fire(target, 'mousedown', 300, 400).defaultPrevented).toBe(true);
    fire(win, 'mouseup', 300, 400);
    expect(geom).toEqual({ x: 100, yTop: 600, width: 300, size: 14 });
  });
});
