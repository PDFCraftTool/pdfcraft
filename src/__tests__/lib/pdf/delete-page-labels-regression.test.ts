import { describe, expect, it } from 'vitest';
import { PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName, PDFNumber, PDFString } from 'pdf-lib';
import { deletePages } from '@/lib/pdf/processors/delete';

async function fixture(pageCount: number, pageLabels: (pdf: PDFDocument) => unknown): Promise<File> {
  const pdf = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) pdf.addPage([200, 300]);
  const labels = pageLabels(pdf);
  if (labels) pdf.catalog.set(PDFName.of('PageLabels'), pdf.context.obj(labels as never));
  const bytes = new Uint8Array(await pdf.save());
  const file = new File([bytes as BlobPart], 'source.pdf', { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes.buffer });
  return file;
}

async function deleted(file: File, pages: number[]): Promise<PDFDocument> {
  const result = await deletePages(file, pages);
  expect(result.success).toBe(true);
  const bytes = await new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(result.result as Blob);
  });
  return PDFDocument.load(bytes);
}

const ROMAN: [number, string][] = [[10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']];
function roman(value: number): string {
  let out = '';
  for (const [amount, digits] of ROMAN) {
    while (value >= amount) {
      out += digits;
      value -= amount;
    }
  }
  return out;
}

/** Every (first page index, label dictionary) pair of a /PageLabels number tree. */
function labelRanges(node: PDFDict, ranges: [number, PDFDict][] = []): [number, PDFDict][] {
  const nums = node.lookupMaybe(PDFName.of('Nums'), PDFArray);
  for (let i = 0; nums && i < nums.size(); i += 2) {
    ranges.push([nums.lookup(i, PDFNumber).asNumber(), nums.lookup(i + 1, PDFDict)]);
  }
  const kids = node.lookupMaybe(PDFName.of('Kids'), PDFArray);
  for (let i = 0; kids && i < kids.size(); i++) labelRanges(kids.lookup(i, PDFDict), ranges);
  return ranges;
}

/** The label a viewer shows for every page. */
function pageLabels(pdf: PDFDocument): string[] {
  const ranges = labelRanges(pdf.catalog.lookup(PDFName.of('PageLabels'), PDFDict));
  const labels: string[] = [];
  ranges.forEach(([start, dict], index) => {
    const next = index + 1 < ranges.length ? ranges[index + 1][0] : pdf.getPageCount();
    const prefix = dict.lookupMaybe(PDFName.of('P'), PDFString, PDFHexString)?.decodeText() ?? '';
    const style = dict.lookupMaybe(PDFName.of('S'), PDFName)?.decodeText();
    const first = dict.lookupMaybe(PDFName.of('St'), PDFNumber)?.asNumber() ?? 1;
    for (let page = start; page < Math.min(next, pdf.getPageCount()); page++) {
      const value = first + page - start;
      labels[page] = prefix + (style === 'D' ? String(value) : style === 'r' ? roman(value) : '');
    }
  });
  return labels;
}

describe('deleting pages keeps the labels of the pages that remain', () => {
  it('does not shift later labels onto earlier pages when a front-matter page is deleted', async () => {
    // Pages 1-3 are i, ii, iii and pages 4-8 are 1-5.
    const file = await fixture(8, () => ({ Nums: [0, { S: 'r' }, 3, { S: 'D' }] }));
    const pdf = await deleted(file, [2]);
    expect(pdf.getPageCount()).toBe(7);
    expect(pageLabels(pdf)).toEqual(['i', 'iii', '1', '2', '3', '4', '5']);
  });

  it('keeps the numbers after a page deleted from the middle of a numbered range', async () => {
    // Pages are Cover, A-7, A-8, A-9, A-10.
    const file = await fixture(5, () => ({
      Nums: [0, { P: PDFHexString.fromText('Cover') }, 1, { S: 'D', P: PDFHexString.fromText('A-'), St: 7 }],
    }));
    const pdf = await deleted(file, [3, 4]);
    expect(pageLabels(pdf)).toEqual(['Cover', 'A-7', 'A-10']);
  });

  it('reads labels stored in a number tree that is split across /Kids', async () => {
    const file = await fixture(6, pdf => ({
      Kids: [
        pdf.context.register(pdf.context.obj({ Limits: [0, 0], Nums: [0, { S: 'r' }] })),
        pdf.context.register(pdf.context.obj({ Limits: [2, 2], Nums: [2, { S: 'D' }] })),
      ],
    }));
    const pdf = await deleted(file, [1, 6]);
    expect(pageLabels(pdf)).toEqual(['ii', '1', '2', '3']);
  });

  it('adds no page labels to a document that has none', async () => {
    const pdf = await deleted(await fixture(3, () => null), [2]);
    expect(pdf.getPageCount()).toBe(2);
    expect(pdf.catalog.has(PDFName.of('PageLabels'))).toBe(false);
  });
});
