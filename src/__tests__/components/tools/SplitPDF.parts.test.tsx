import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { SplitPDFTool } from '@/components/tools/split/SplitPDFTool';

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => {
    const map: Record<string, string> = {
      'splitPdf.pagePreviewTitle': 'Select Pages',
      'splitPdf.modeNTimesShort': 'Split N Parts',
      'splitPdf.splitCountLabel': 'Number of Parts',
    };
    return map[key] || key;
  },
  useLocale: () => 'en',
}));

vi.mock('@/lib/pdf/loader', () => ({
  loadPdfjs: () => import('pdfjs-dist'),
}));

vi.mock('pdfjs-dist', () => ({
  GlobalWorkerOptions: { workerSrc: 'mock-worker.js' },
  getDocument: () => ({
    promise: Promise.resolve({
      numPages: 50,
      getPage: async () => ({
        getViewport: () => ({ width: 100, height: 150 }),
        render: () => ({ promise: Promise.resolve() }),
      }),
      getOutline: async () => [],
    }),
  }),
}));

vi.mock('@/components/tools/FileUploader', () => ({
  FileUploader: ({ onFilesSelected }: { onFilesSelected: (files: File[]) => void }) => (
    <button
      data-testid="mock-uploader"
      onClick={() => {
        const file = new File(['%PDF-1.4'], 'test.pdf', { type: 'application/pdf' });
        Object.defineProperty(file, 'arrayBuffer', { value: async () => new ArrayBuffer(8) });
        onFilesSelected([file]);
      }}
    >
      Upload PDF
    </button>
  ),
}));

vi.mock('@/components/tools/ProcessingProgress', () => ({
  ProcessingProgress: () => <div data-testid="processing-progress" />,
}));

vi.mock('@/components/tools/DownloadButton', () => ({
  DownloadButton: () => <button data-testid="download-btn">Download</button>,
}));

vi.mock('@/lib/tauri-bridge', () => ({
  saveBlobFile: vi.fn(),
}));

describe('SplitPDFTool - number of parts', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      drawImage: vi.fn(),
      fillRect: vi.fn(),
    } as any);
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/jpeg;base64,mock');
  });

  const typeParts = async (value: string) => {
    render(<SplitPDFTool />);
    fireEvent.click(screen.getByTestId('mock-uploader'));
    await screen.findByText(/Select Pages/i);
    fireEvent.click(screen.getByText('Split N Parts'));
    const input = screen.getByLabelText('Number of Parts');
    await userEvent.clear(input);
    await userEvent.type(input, value);
    return input;
  };

  it.each(['10', '15', '5'])('keeps %s as typed', async (value) => {
    const input = await typeParts(value);
    expect(input).toHaveValue(Number(value));
    fireEvent.blur(input);
    expect(input).toHaveValue(Number(value));
  });

  it.each([
    ['1', 2],
    ['99', 50],
  ])('changes %s to %i when leaving the field', async (value, result) => {
    const input = await typeParts(value);
    fireEvent.blur(input);
    expect(input).toHaveValue(result);
  });
});
