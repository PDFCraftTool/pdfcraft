import { describe, expect, it, vi, beforeEach } from 'vitest';
import { PDFDocument, PDFName, PDFNumber } from 'pdf-lib';
import { PDFErrorCode } from '@/types/pdf';
import { executeStudioOperation } from '@/components/studio/studio-processors';
import { OrganizePDFProcessor, organizePDF } from '@/lib/pdf/processors/organize';

const { extractPagesMock } = vi.hoisted(() => ({ extractPagesMock: vi.fn() }));

vi.mock('@/lib/pdf/pymupdf-loader', () => ({
  loadPyMuPDF: async () => ({ extractPages: extractPagesMock }),
}));

async function createPdf(pageCount = 5): Promise<File> {
  const pdf = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) {
    pdf.addPage([200 + i, 300]);
  }
  const bytes = new Uint8Array(await pdf.save());
  const file = new File([bytes], 'source.pdf', { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes.slice().buffer });
  return file;
}

async function createMiscountedPdf(): Promise<File> {
  const pdf = await PDFDocument.create();
  for (let i = 0; i < 3; i++) {
    pdf.addPage([200 + i, 300]);
  }
  pdf.catalog.Pages().set(PDFName.of('Count'), PDFNumber.of(2));
  const bytes = new Uint8Array(await pdf.save());
  const file = new File([bytes], 'miscounted.pdf', { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes.slice().buffer });
  return file;
}

async function blobBytes(blob: Blob): Promise<Uint8Array> {
  const bytes = await new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });
  return new Uint8Array(bytes);
}

async function pageWidths(blob: Blob): Promise<number[]> {
  const pdf = await PDFDocument.load(await blobBytes(blob));
  return pdf.getPages().map((page) => page.getWidth());
}

describe('organize engine routing', () => {
  beforeEach(() => {
    extractPagesMock.mockReset();
    extractPagesMock.mockImplementation(async (file: File) => {
      const bytes = await file.arrayBuffer();
      return new Blob([bytes], { type: 'application/pdf' });
    });
  });

  it('routes Studio non-permutation orders to existing extraction with the exact ordered list', async () => {
    const file = await createPdf(5);

    await executeStudioOperation(file, 'organize-pdf', {
      sortMode: 'custom',
      customOrder: '3-4, 1, 3',
    });
    expect(extractPagesMock).toHaveBeenCalledTimes(1);
    expect(extractPagesMock.mock.calls[0][0]).toBe(file);
    expect(extractPagesMock.mock.calls[0][1]).toEqual([3, 4, 1, 3]);

    extractPagesMock.mockClear();
    await executeStudioOperation(file, 'organize-pdf', {
      sortMode: 'custom',
      customOrder: '2-3',
    });
    expect(extractPagesMock).toHaveBeenCalledTimes(1);
    expect(extractPagesMock.mock.calls[0][1]).toEqual([2, 3]);
  });

  it('keeps Studio full permutations on the in-place pdf-lib path', async () => {
    const file = await createPdf(5);
    const blob = await executeStudioOperation(file, 'organize-pdf', { sortMode: 'reverse' });
    expect(extractPagesMock).not.toHaveBeenCalled();
    expect(await pageWidths(blob)).toEqual([204, 203, 202, 201, 200]);
  });

  it('keeps regular numeric callers on the existing extraction engine', async () => {
    const file = await createPdf(4);

    const repeated = await organizePDF(file, [3, 1, 1]);
    expect(repeated.success).toBe(true);
    expect(extractPagesMock).toHaveBeenCalledTimes(1);
    expect(extractPagesMock.mock.calls[0][1]).toEqual([3, 1, 1]);

    extractPagesMock.mockClear();
    const permutation = await organizePDF(file, [2, 1, 4, 3]);
    expect(permutation.success).toBe(true);
    expect(extractPagesMock).toHaveBeenCalledTimes(1);
    expect(extractPagesMock.mock.calls[0][1]).toEqual([2, 1, 4, 3]);

    extractPagesMock.mockClear();
    await executeStudioOperation(file, 'organize-pdf', {
      pageOrder: [2, 1, 4, 3],
      sortMode: 'custom',
      customOrder: '1-2',
    });
    expect(extractPagesMock).toHaveBeenCalledTimes(1);
    expect(extractPagesMock.mock.calls[0][1]).toEqual([2, 1, 4, 3]);
  });

  it('returns PROCESSING_FAILED when legacy fallback or Studio full-permutation reorder fails', async () => {
    const file = await createMiscountedPdf();
    extractPagesMock.mockRejectedValueOnce(new Error('unavailable'));

    const legacyResult = await organizePDF(file, [2, 3]);
    expect(legacyResult.success).toBe(false);
    expect(legacyResult.error?.code).toBe(PDFErrorCode.PROCESSING_FAILED);

    const studioResult = await new OrganizePDFProcessor().processStudio({
      files: [file],
      options: { sortMode: 'reverse' },
    });
    expect(studioResult.success).toBe(false);
    expect(studioResult.error?.code).toBe(PDFErrorCode.PROCESSING_FAILED);
  });
});
