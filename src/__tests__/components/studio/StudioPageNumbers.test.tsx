import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import React from 'react';
import { PDFDocument, PDFArray, PDFRawStream, PDFHexString, decodePDFRawStream } from 'pdf-lib';
import { NextIntlClientProvider } from 'next-intl';
import { StudioToolDrawer } from '@/components/studio/StudioToolDrawer';
import { PageNumbersProcessor } from '@/lib/pdf/processors/page-numbers';
import en from '../../../../messages/en.json';
import zhTW from '../../../../messages/zh-TW.json';

const PAGES = 12;

async function inputFile(): Promise<File> {
  const pdf = await PDFDocument.create();
  for (let i = 0; i < PAGES; i++) pdf.addPage();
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

// Fill in the drawer, apply it and number a PDF with the options it sends
async function numbersFromDrawer(fill: () => void): Promise<string[]> {
  const onApply = vi.fn().mockResolvedValue(undefined);
  render(
    <NextIntlClientProvider locale="en" messages={en}>
      <StudioToolDrawer
        toolId="page-numbers"
        onClose={vi.fn()}
        onApply={onApply}
        onExport={vi.fn()}
        isApplying={false}
        locale="en"
      />
    </NextIntlClientProvider>
  );
  fill();
  fireEvent.click(screen.getByRole('button', { name: /apply/i }));
  await waitFor(() => expect(onApply).toHaveBeenCalled());
  const result = await new PageNumbersProcessor().process({
    files: [await inputFile()],
    options: onApply.mock.calls[0][1],
  });
  expect(result.success).toBe(true);
  const saved = await PDFDocument.load(await outputBytes(result.result as Blob));
  return Array.from({ length: PAGES }, (_, i) => textOnPage(saved, i));
}

describe('Studio page numbers', () => {
  afterEach(cleanup);

  it('prints "1 / 12" for the page-of-total format', async () => {
    const numbers = await numbersFromDrawer(() => fireEvent.click(screen.getByText('1 / 10')));
    expect([numbers[0], numbers[11]]).toEqual(['1 / 12', '12 / 12']);
  });

  it('prints Roman numerals for the Roman format', async () => {
    const numbers = await numbersFromDrawer(() => fireEvent.click(screen.getByText('I, II, III...')));
    expect(numbers.slice(0, 4)).toEqual(['I', 'II', 'III', 'IV']);
  });

  it('prints plain numbers for the number format', async () => {
    const numbers = await numbersFromDrawer(() => fireEvent.click(screen.getByText('1, 2, 3...')));
    expect([numbers[0], numbers[11]]).toEqual(['1', '12']);
  });

  it('labels the first numbered page in the page language', () => {
    render(
      <NextIntlClientProvider locale="zh-TW" messages={zhTW}>
        <StudioToolDrawer
          toolId="page-numbers"
          onClose={vi.fn()}
          onApply={vi.fn()}
          onExport={vi.fn()}
          isApplying={false}
          locale="zh-TW"
        />
      </NextIntlClientProvider>
    );
    expect(screen.getByLabelText('從第幾頁開始編頁碼')).toBeInTheDocument();
  });

  it('starts numbering at the chosen page', async () => {
    const numbers = await numbersFromDrawer(() => {
      fireEvent.change(screen.getByLabelText('First Numbered Page'), { target: { value: '11' } });
    });
    expect(numbers).toEqual([...Array(10).fill(''), '1 / 2', '2 / 2']);
  });
});
