import { describe, it, expect } from 'vitest';
import { PDFDocument, PDFArray, PDFName, PDFRawStream, PDFHexString, decodePDFRawStream } from 'pdf-lib';
import { PageNumbersProcessor, type PageNumberOptions } from '@/lib/pdf/processors/page-numbers';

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

async function number(bytes: Bytes, options: PageNumberOptions): Promise<ArrayBuffer> {
  const file = new File([bytes as BlobPart], 'source.pdf', { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes });
  const result = await new PageNumbersProcessor().process({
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

describe('numbering a document again', () => {
  it('replaces the earlier numbers and keeps the page content', async () => {
    const once = await number(await source(3), { startNumber: 2 });
    expect(await texts(once)).toEqual([['BODY1', '2'], ['BODY2', '3'], ['BODY3', '4']]);
    const twice = await number(once, { startNumber: 1 });
    expect(await texts(twice)).toEqual([['BODY1', '1'], ['BODY2', '2'], ['BODY3', '3']]);
    const thrice = await number(twice, { startNumber: 7 });
    expect(await texts(thrice)).toEqual([['BODY1', '7'], ['BODY2', '8'], ['BODY3', '9']]);
  });

  it('clears numbers from pages that are now before the first numbered page', async () => {
    const once = await number(await source(3), {});
    const twice = await number(once, { firstNumberedPage: 3 });
    expect(await texts(twice)).toEqual([['BODY1'], ['BODY2'], ['BODY3', '1']]);
  });

  it('replaces numbers after pages were copied to another document', async () => {
    const once = await PDFDocument.load(await number(await source(3), {}));
    const reordered = await PDFDocument.create();
    for (const page of await reordered.copyPages(once, [2, 0])) reordered.addPage(page);
    expect(await texts(await number(await reordered.save(), {}))).toEqual([['BODY3', '1'], ['BODY1', '2']]);
  });

  it('replaces numbers when two pages share the same content', async () => {
    const pdf = await PDFDocument.load(await number(await source(2), {}));
    const [first, second] = pdf.getPages();
    second.node.set(PDFName.of('Contents'), first.node.Contents()!);
    expect(await texts(await number(await pdf.save(), { startNumber: 5 })))
      .toEqual([['BODY1', '5'], ['BODY1', '6']]);
  });

  it('leaves text drawn by others in place', async () => {
    const pdf = await PDFDocument.load(await source(1));
    pdf.getPage(0).drawText('1', { x: 300, y: 30 });
    expect(await texts(await number(await pdf.save(), {}))).toEqual([['BODY1', '1', '1']]);
  });
});
