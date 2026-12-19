import { describe, it, expect } from 'vitest';
import { PDFDocument, PDFDict, PDFName, PDFString } from 'pdf-lib';
import {
  createForm,
  formatDateFieldValue,
  DATE_FIELD_FORMATS,
} from '@/lib/pdf/processors/form-creator';

function bytesToFile(pdfBytes: Uint8Array, name = 'form.pdf'): File {
  const arrayBuffer = pdfBytes.buffer.slice(
    pdfBytes.byteOffset,
    pdfBytes.byteOffset + pdfBytes.byteLength
  ) as ArrayBuffer;
  const file = new File([arrayBuffer], name, { type: 'application/pdf' });
  if (typeof file.arrayBuffer !== 'function') {
    Object.defineProperty(file, 'arrayBuffer', {
      value: async () => arrayBuffer,
      writable: false,
    });
  }
  return file;
}

async function blobToUint8Array(blob: Blob): Promise<Uint8Array> {
  if (typeof blob.arrayBuffer === 'function') {
    const buf = await blob.arrayBuffer();
    return new Uint8Array(buf);
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
    reader.onerror = reject;
    reader.readAsArrayBuffer(blob);
  });
}

async function createBlankPdfFile(): Promise<File> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.addPage([595, 842]);
  const pdfBytes = await pdfDoc.save();
  return bytesToFile(pdfBytes, 'blank.pdf');
}

describe('formatDateFieldValue', () => {
  it('formats an ISO date into each supported display format', () => {
    expect(formatDateFieldValue('2026-01-15', 'YYYY-MM-DD')).toBe('2026-01-15');
    expect(formatDateFieldValue('2026-01-15', 'MM/DD/YYYY')).toBe('01/15/2026');
    expect(formatDateFieldValue('2026-01-15', 'DD/MM/YYYY')).toBe('15/01/2026');
    expect(formatDateFieldValue('2026-01-15', 'YYYY/MM/DD')).toBe('2026/01/15');
  });

  it('defaults to the ISO format when no format is supplied', () => {
    expect(formatDateFieldValue('2026-01-15')).toBe('2026-01-15');
    expect(formatDateFieldValue('2026-01-15', undefined)).toBe('2026-01-15');
  });

  it('leaves values that are not ISO dates unchanged', () => {
    expect(formatDateFieldValue('15/01/2026', 'DD/MM/YYYY')).toBe('15/01/2026');
    expect(formatDateFieldValue('', 'DD/MM/YYYY')).toBe('');
  });
});

describe('FormCreatorProcessor date fields (#369)', () => {
  it('applies the selected date format to the created field', async () => {
    const input = await createBlankPdfFile();

    const output = await createForm(input, {
      fields: [
        {
          type: 'date',
          name: 'invoiceDate',
          pageNumber: 1,
          x: 50,
          y: 700,
          width: 150,
          height: 24,
          dateFormat: 'DD/MM/YYYY',
          defaultValue: '2026-01-15',
        },
      ],
    });

    expect(output.success).toBe(true);
    const bytes = await blobToUint8Array(output.result as Blob);
    const saved = await PDFDocument.load(bytes);
    const field = saved.getForm().getTextField('invoiceDate');

    const additionalActions = field.acroField.dict.lookup(PDFName.of('AA'), PDFDict);
    const formatAction = additionalActions.lookup(PDFName.of('F'), PDFDict);
    const js = formatAction.lookup(PDFName.of('JS'), PDFString);
    expect(js.decodeText()).toBe('AFDate_FormatEx("dd/mm/yyyy");');

    // The default value (ISO from the date picker) is stored in the chosen format
    expect(field.getText()).toBe('15/01/2026');
  });

  it('falls back to the default ISO format when dateFormat is omitted', async () => {
    const input = await createBlankPdfFile();

    const output = await createForm(input, {
      fields: [
        {
          type: 'date',
          name: 'startDate',
          pageNumber: 1,
          x: 50,
          y: 700,
          width: 150,
          height: 24,
        },
      ],
    });

    expect(output.success).toBe(true);
    const bytes = await blobToUint8Array(output.result as Blob);
    const saved = await PDFDocument.load(bytes);
    const field = saved.getForm().getTextField('startDate');

    const additionalActions = field.acroField.dict.lookup(PDFName.of('AA'), PDFDict);
    const formatAction = additionalActions.lookup(PDFName.of('F'), PDFDict);
    const js = formatAction.lookup(PDFName.of('JS'), PDFString);
    expect(js.decodeText()).toBe(`AFDate_FormatEx("${DATE_FIELD_FORMATS['YYYY-MM-DD']}");`);
  });
});
