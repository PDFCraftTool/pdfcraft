import { describe, it, expect } from 'vitest';
import { PDFDocument, PDFArray, PDFRawStream, PDFHexString, decodePDFRawStream } from 'pdf-lib';
import { PageNumbersProcessor, type PageNumberOptions } from '@/lib/pdf/processors/page-numbers';

async function inputFile(pageCount: number): Promise<File> {
  const pdf = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) pdf.addPage();
  const bytes = new Uint8Array(await pdf.save());
  const file = new File([bytes as BlobPart], 'source.pdf', { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes.buffer });
  return file;
}

async function outputBytes(blob: Blob): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });
}

function textOnPage(pdf: PDFDocument, index: number): string {
  const contents = pdf.getPage(index).node.Contents();
  const refs = contents instanceof PDFArray ? contents.asArray() : [contents];
  return refs.flatMap(ref => {
    const stream = pdf.context.lookup(ref);
    if (!(stream instanceof PDFRawStream)) return [];
    const text = new TextDecoder().decode(decodePDFRawStream(stream).decode());
    return [...text.matchAll(/<([0-9A-Fa-f]+)> Tj/g)].map(m => PDFHexString.of(m[1]).decodeText());
  }).join('');
}

async function run(pageCount: number, options: PageNumberOptions) {
  return new PageNumbersProcessor().process({
    files: [await inputFile(pageCount)],
    options: options as Record<string, unknown>,
  });
}

async function numbers(pageCount: number, options: PageNumberOptions): Promise<string[]> {
  const result = await run(pageCount, options);
  expect(result.success).toBe(true);
  const saved = await PDFDocument.load(await outputBytes(result.result as Blob));
  return Array.from({ length: pageCount }, (_, i) => textOnPage(saved, i));
}

const blank = (n: number) => Array<string>(n).fill('');
const sequence = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

describe('first numbered page', () => {
  it('leaves 10 pages blank and numbers page 11 as 1', async () => {
    expect(await numbers(30, { firstNumberedPage: 11 }))
      .toEqual([...blank(10), ...sequence(1, 20).map(String)]);
  });

  it('excludes the blank pages from the total', async () => {
    expect(await numbers(30, { firstNumberedPage: 11, format: 'page-of-total' }))
      .toEqual([...blank(10), ...sequence(1, 20).map(n => `Page ${n} of 20`)]);
  });

  it('prints the physical page number when startNumber matches', async () => {
    expect(await numbers(30, { firstNumberedPage: 11, startNumber: 11, format: 'page-of-total' }))
      .toEqual([...blank(10), ...sequence(11, 30).map(n => `Page ${n} of 30`)]);
  });

  it('matches skipFirstPage when set to 2', async () => {
    const options: PageNumberOptions = { startNumber: 5, format: 'page-of-total' };
    expect(await numbers(4, { ...options, firstNumberedPage: 2 }))
      .toEqual(await numbers(4, { ...options, skipFirstPage: true }));
  });

  it('numbers only the last page when it is the first numbered page', async () => {
    expect(await numbers(3, { firstNumberedPage: 3, format: 'page-of-total' }))
      .toEqual(['', '', 'Page 1 of 1']);
  });

  it('keeps odd-only filtering on physical pages', async () => {
    expect(await numbers(6, { firstNumberedPage: 3, pageMode: 'odd-only' }))
      .toEqual(['', '', '1', '', '3', '']);
  });

  it('rejects a first page beyond the end of the document', async () => {
    const result = await run(3, { firstNumberedPage: 4 });
    expect(result.success).toBe(false);
    expect(result.error?.code).toBe('INVALID_OPTIONS');
  });
});
