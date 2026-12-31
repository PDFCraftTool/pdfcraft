import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PDFDocument, PDFName, PDFString } from 'pdf-lib';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

/** A page with 請求書 in a font that is not embedded and uses a predefined character map. */
async function japanesePdf(): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([200, 100]);
  const cidFont = pdf.context.register(pdf.context.obj({
    Type: 'Font',
    Subtype: 'CIDFontType0',
    BaseFont: 'HeiseiKakuGo-W5',
    CIDSystemInfo: { Registry: PDFString.of('Adobe'), Ordering: PDFString.of('Japan1'), Supplement: 2 },
    FontDescriptor: {
      Type: 'FontDescriptor', FontName: 'HeiseiKakuGo-W5', Flags: 4, FontBBox: [0, -200, 1000, 900],
      ItalicAngle: 0, Ascent: 750, Descent: -250, CapHeight: 750, StemV: 100,
    },
  }));
  page.node.setFontDictionary(PDFName.of('F1'), pdf.context.register(pdf.context.obj({
    Type: 'Font', Subtype: 'Type0', BaseFont: 'HeiseiKakuGo-W5', Encoding: 'UniJIS-UCS2-H', DescendantFonts: [cidFont],
  })));
  page.node.addContentStream(pdf.context.register(pdf.context.stream('BT /F1 20 Tf 20 40 Td <8ACB6C4266F8> Tj ET')));
  return pdf.save();
}

describe('PDF.js character maps', () => {
  it('reads Japanese text that needs a predefined character map', async () => {
    // PDF.js reads the maps from disk in Node, so point the base path at the shipped files.
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', path.resolve('public'));
    const { loadPdfjs } = await import('@/lib/pdf/loader');
    const pdfjs = await loadPdfjs();
    pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(path.resolve('node_modules/pdfjs-dist/build/pdf.worker.mjs')).href;

    const pdf = await pdfjs.getDocument({ data: await japanesePdf() }).promise;
    const { items } = await (await pdf.getPage(1)).getTextContent();

    expect(items.map((item) => ('str' in item ? item.str : '')).join('')).toBe('請求書');
  });

  it('adds the maps to every kind of source and keeps the options of the caller', async () => {
    const { withDocumentDefaults } = await import('@/lib/pdf/loader');
    const getDocument = vi.fn();
    const pdfjs = withDocumentDefaults({ getDocument, version: '4' } as unknown as typeof import('pdfjs-dist'));
    const data = new Uint8Array(4);
    const defaults = {
      cMapUrl: '/pdfjs-viewer/cmaps/',
      cMapPacked: true,
      standardFontDataUrl: '/pdfjs-viewer/standard_fonts/',
    };

    for (const [source, expected] of [
      ['blob:preview', { url: 'blob:preview' }],
      [data, { data }],
      [data.buffer, { data: data.buffer }],
      [{ data, password: 'secret' }, { data, password: 'secret' }],
      [{ data, cMapUrl: '/other/' }, { data, cMapUrl: '/other/' }],
    ] as const) {
      pdfjs.getDocument(source as Parameters<typeof pdfjs.getDocument>[0]);
      expect(getDocument).toHaveBeenLastCalledWith({ ...defaults, ...expected });
    }
    expect(pdfjs.version).toBe('4');
  });
});
