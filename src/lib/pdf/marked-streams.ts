/**
 * Content streams that a tool can find again and replace when the same
 * document is processed a second time.
 */

import type { PDFDocument, PDFObject, PDFPage, PDFRef } from 'pdf-lib';
import type { loadPdfLib } from './loader';

type PdfLib = Awaited<ReturnType<typeof loadPdfLib>>;

/** Remove every content stream that carries `key`. */
export function removeMarkedStreams(pdfLib: PdfLib, pdf: PDFDocument, key: string): void {
  const { PDFArray, PDFName, PDFRef, PDFStream } = pdfLib;
  const name = PDFName.of(key);
  const removed = new Set<PDFRef>();

  for (const page of pdf.getPages()) {
    const contents = page.node.Contents();
    if (!(contents instanceof PDFArray)) continue;
    for (let i = contents.size() - 1; i >= 0; i--) {
      const ref = contents.get(i);
      const stream = pdf.context.lookup(ref);
      if (!(ref instanceof PDFRef) || !(stream instanceof PDFStream) || !stream.dict.has(name)) continue;
      contents.remove(i);
      removed.add(ref);
    }
  }
  removed.forEach(ref => pdf.context.delete(ref));
}

/** Run `draw` and set `key` on the content stream it adds, if any. */
export function drawMarked(pdfLib: PdfLib, page: PDFPage, key: string, draw: () => void): void {
  const { PDFArray, PDFName, PDFBool, PDFStream } = pdfLib;
  const lastStream = (): PDFObject | undefined => {
    const contents = page.node.Contents();
    return contents instanceof PDFArray && contents.size() > 0
      ? contents.lookup(contents.size() - 1)
      : contents;
  };

  const before = lastStream();
  draw();
  const added = lastStream();
  if (added !== before && added instanceof PDFStream) added.dict.set(PDFName.of(key), PDFBool.True);
}
