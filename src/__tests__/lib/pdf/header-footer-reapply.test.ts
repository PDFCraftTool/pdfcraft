import { describe, it, expect } from 'vitest';
import { PDFDocument, PDFArray, PDFRawStream, PDFHexString, decodePDFRawStream } from 'pdf-lib';
import { HeaderFooterProcessor, type HeaderFooterOptions } from '@/lib/pdf/processors/header-footer';
import { PageNumbersProcessor } from '@/lib/pdf/processors/page-numbers';

type Bytes = ArrayBuffer | Uint8Array;

async function outputBytes(blob: Blob): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });
}

async function source(pageCount: number): Promise<Bytes> {
  const pdf = await PDFDocument.create();
  for (let i = 1; i <= pageCount; i++) pdf.addPage().drawText(`BODY${i}`);
  return pdf.save();
}

async function apply(bytes: Bytes, options: HeaderFooterOptions): Promise<ArrayBuffer> {
  const file = new File([bytes as BlobPart], 'source.pdf', { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes });
  const result = await new HeaderFooterProcessor().process({
    files: [file],
    options: options as Record<string, unknown>,
  });
  expect(result.success).toBe(true);
  return outputBytes(result.result as Blob);
}

async function texts(bytes: Bytes): Promise<string[][]> {
  const pdf = await PDFDocument.load(bytes);
  return pdf.getPages().map(page => {
    const contents = page.node.Contents();
    const refs = contents instanceof PDFArray ? contents.asArray() : [contents];
    return refs.flatMap(ref => {
      const stream = pdf.context.lookup(ref);
      if (!(stream instanceof PDFRawStream)) return [];
      const text = new TextDecoder().decode(decodePDFRawStream(stream).decode());
      return [...text.matchAll(/<([0-9A-Fa-f]+)> Tj/g)].map(m => PDFHexString.of(m[1]).decodeText());
    });
  });
}

describe('applying a header and footer again', () => {
  it('replaces the earlier text and keeps the page content', async () => {
    const once = await apply(await source(2), { header: { left: 'Draft' }, footer: { center: '{page} / {total}' } });
    expect(await texts(once)).toEqual([['BODY1', 'Draft', '1 / 2'], ['BODY2', 'Draft', '2 / 2']]);
    const twice = await apply(once, { header: { left: 'Final' } });
    expect(await texts(twice)).toEqual([['BODY1', 'Final'], ['BODY2', 'Final']]);
  });

  it('clears pages that are no longer in the range', async () => {
    const once = await apply(await source(2), { header: { left: 'A' } });
    expect(await texts(await apply(once, { header: { left: 'B' }, pageRange: '2' }))).toEqual([['BODY1'], ['BODY2', 'B']]);
  });

  it('keeps the page content when nothing is drawn', async () => {
    const once = await apply(await source(1), {});
    expect(await texts(await apply(once, { header: { left: 'A' } }))).toEqual([['BODY1', 'A']]);
  });

  it('does not touch page numbers', async () => {
    const file = new File([], 'source.pdf', { type: 'application/pdf' });
    const bytes = await source(1);
    Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes });
    const numbered = await new PageNumbersProcessor().process({ files: [file], options: {} });
    const once = await apply(await outputBytes(numbered.result as Blob), { header: { left: 'A' } });
    expect(await texts(await apply(once, { header: { left: 'B' } }))).toEqual([['BODY1', '1', 'B']]);
  });
});
