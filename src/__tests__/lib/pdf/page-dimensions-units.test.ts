import { describe, it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { PageDimensionsProcessor } from '@/lib/pdf/processors/page-dimensions';

async function inputFile(pdf: PDFDocument): Promise<File> {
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

describe('page dimensions metric units', () => {
  it('reports centimeters and millimeters for a Letter-size page', async () => {
    const pdf = await PDFDocument.create();
    pdf.addPage([612, 792]);
    const result = await new PageDimensionsProcessor().process({
      files: [await inputFile(pdf)],
      options: { displayUnit: 'cm' },
    });
    expect(result.success).toBe(true);
    const report = JSON.parse(new TextDecoder().decode(await outputBytes(result.result as Blob)));
    expect(report.pages[0]).toMatchObject({
      widthPt: 612,
      heightPt: 792,
      widthMm: 215.9,
      heightMm: 279.4,
      widthCm: 21.59,
      heightCm: 27.94,
    });
  });
});
