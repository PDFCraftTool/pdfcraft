import { describe, expect, it } from 'vitest';
import { PDFArray, PDFDocument, PDFRawStream, decodePDFRawStream, degrees } from 'pdf-lib';
import { addPageNumbers } from '@/lib/pdf/processors/page-numbers';

const WIDTH = 200;
const HEIGHT = 300;

async function fixture(rotation: number, crop?: [number, number, number, number]): Promise<File> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([WIDTH, HEIGHT]);
  if (crop) page.setCropBox(...crop);
  page.setRotation(degrees(rotation));
  const bytes = new Uint8Array(await pdf.save());
  const file = new File([bytes as BlobPart], 'source.pdf', { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes.buffer });
  return file;
}

async function load(blob: Blob): Promise<PDFDocument> {
  const bytes = await new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });
  return PDFDocument.load(bytes);
}

/** Text matrices (a b c d e f Tm) found in the page's content streams. */
function textMatrices(pdf: PDFDocument): number[][] {
  const contents = pdf.getPage(0).node.Contents();
  const refs = contents instanceof PDFArray ? contents.asArray() : [contents];
  return refs.flatMap(ref => {
    const stream = pdf.context.lookup(ref);
    if (!(stream instanceof PDFRawStream)) return [];
    const text = new TextDecoder().decode(decodePDFRawStream(stream).decode());
    return [...text.matchAll(/([-\d.e]+) ([-\d.e]+) ([-\d.e]+) ([-\d.e]+) ([-\d.e]+) ([-\d.e]+) Tm/g)].map(m => m.slice(1).map(Number));
  });
}

/** Where a viewer shows a point of the unrotated page, for a clockwise /Rotate. */
function displayed(rotation: number, x: number, y: number): [number, number] {
  switch (rotation) {
    case 90: return [y, WIDTH - x];
    case 180: return [WIDTH - x, HEIGHT - y];
    case 270: return [HEIGHT - y, x];
    default: return [x, y];
  }
}

function expectUpright(rotation: number, matrix: number[], expectedBaseline: { fromLeft?: number; fromBottom?: number; fromTop?: number }) {
  const [a, b, , , e, f] = matrix;
  // Baseline direction as the viewer sees it: along the displayed x axis.
  const [x0, y0] = displayed(rotation, e, f);
  const [x1, y1] = displayed(rotation, e + a, f + b);
  expect(x1 - x0).toBeCloseTo(1);
  expect(y1 - y0).toBeCloseTo(0);
  const shownHeight = rotation % 180 === 90 ? WIDTH : HEIGHT;
  if (expectedBaseline.fromLeft !== undefined) expect(x0).toBeCloseTo(expectedBaseline.fromLeft);
  if (expectedBaseline.fromBottom !== undefined) expect(y0).toBeCloseTo(expectedBaseline.fromBottom);
  if (expectedBaseline.fromTop !== undefined) expect(shownHeight - y0).toBeCloseTo(expectedBaseline.fromTop);
}

describe.each([0, 90, 180, 270])('text added to a page with /Rotate %i', rotation => {
  it('puts the page number at the bottom-left of the displayed page, upright', async () => {
    const result = await addPageNumbers(await fixture(rotation), { position: 'bottom-left', margin: 30 });
    expect(result.success).toBe(true);
    const pdf = await load(result.result as Blob);
    expect(pdf.getPage(0).getRotation().angle).toBe(rotation);
    const [matrix] = textMatrices(pdf);
    expectUpright(rotation, matrix, { fromLeft: 30, fromBottom: 30 });
  });
});

it.each([
  [0, 50, 70],
  [90, 130, 70],
  [180, 130, 210],
  [270, 50, 210],
])('keeps the page number inside the visible bottom-left corner at %i degrees', async (rotation, x, y) => {
  const result = await addPageNumbers(await fixture(rotation, [40, 60, 100, 160]), {
    position: 'bottom-left', margin: 10,
  });
  expect(result.success).toBe(true);
  const pdf = await load(result.result as Blob);
  expect(pdf.getPage(0).getCropBox()).toEqual({ x: 40, y: 60, width: 100, height: 160 });
  const [matrix] = textMatrices(pdf);
  expect(matrix[4]).toBeCloseTo(x);
  expect(matrix[5]).toBeCloseTo(y);
});

it('falls back to the media box when the crop lies outside the page', async () => {
  const result = await addPageNumbers(await fixture(0, [250, 350, 100, 160]), {
    position: 'bottom-left', margin: 10,
  });
  expect(result.success).toBe(true);
  const [matrix] = textMatrices(await load(result.result as Blob));
  expectUpright(0, matrix, { fromLeft: 10, fromBottom: 10 });
});
