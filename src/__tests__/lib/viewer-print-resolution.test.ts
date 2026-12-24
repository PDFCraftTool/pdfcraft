import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

const win: Record<string, any> = { addEventListener: () => {}, parent: { document: { addEventListener: () => {} } } };
runInNewContext(readFileSync('public/pdfjs-viewer/pdfcraft-viewer.js', 'utf8'), { window: win });
const resolution = (count: number, width = 595, height = 842) =>
  win.pdfcraftViewer.printResolution(Array.from({ length: count }, () => ({ width, height })));

describe('viewer print resolution', () => {
  it('prints ordinary documents at 300 dpi', () => {
    expect(resolution(1)).toBe(300);
    expect(resolution(100)).toBe(300);
  });

  it('lowers the resolution for long documents and large sheets', () => {
    expect(resolution(200)).toBeLessThan(300);
    expect(resolution(1, 2384, 3370)).toBeLessThan(300);
  });

  it('never goes below 150 dpi', () => {
    expect(resolution(2000)).toBe(150);
    expect(resolution(1, 10000, 14000)).toBe(150);
  });
});
