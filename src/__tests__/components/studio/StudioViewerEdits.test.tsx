import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import JSZip from 'jszip';
import React from 'react';
import { PDFStudio } from '@/components/studio/PDFStudio';
import * as processors from '@/components/studio/studio-processors';
import { saveBlobFile } from '@/lib/tauri-bridge';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }) }));
vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }));
vi.mock('@/lib/tauri-bridge', () => ({
  isTauri: vi.fn(() => false),
  saveBlobFile: vi.fn().mockResolvedValue(true),
  getSystemPrinters: vi.fn().mockResolvedValue([]),
  printPdfFile: vi.fn().mockResolvedValue({ success: true }),
}));

const pdf = (name: string) => new File([`original ${name}`], name, { type: 'application/pdf' });
const text = (blob: Blob) => new Promise<string>((resolve) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result));
  reader.readAsText(blob);
});

describe('Studio keeps what was added in the viewer', () => {
  const contentWindow = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow')!;
  let urls: Blob[];
  let edits: Map<string, unknown>;
  const saveDocument = vi.fn();
  const app: Record<string, any> = {};
  let keydown: ((e: unknown) => void) | undefined;

  // A new object URL means that the viewer reloads without its edits.
  const shown = () => text(urls[urls.length - 1]);
  const edit = () => { edits.set('text', { value: 'x' }); };

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    urls = [];
    edits = new Map();
    keydown = undefined;
    saveDocument.mockImplementation(async () => new TextEncoder().encode('edited in viewer'));
    app.pdfDocument = {
      annotationStorage: { size: 1, get serializable() { return { map: edits }; }, resetModified: () => {} },
      saveDocument,
    };
    URL.createObjectURL = vi.fn((blob: Blob) => { urls.push(blob); edits = new Map(); return `blob:${urls.length}`; }) as never;
    URL.revokeObjectURL = vi.fn();
    Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', {
      configurable: true,
      get: () => ({
        PDFViewerApplication: app,
        addEventListener: (type: string, fn: any) => { if (type === 'keydown') keydown = fn; },
        removeEventListener: () => {},
      }),
    });
  });

  afterEach(() => {
    cleanup();
    Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', contentWindow);
  });

  const open = (...names: string[]) => {
    const { container } = render(<PDFStudio locale="en" initialFile={pdf(names[0])} />);
    if (names.length > 1) {
      const root = container.firstChild as HTMLElement;
      fireEvent.drop(root, { dataTransfer: { files: names.slice(1).map(pdf), types: ['Files'] } });
    }
  };

  it('exports the edited document without reloading the viewer', async () => {
    open('a.pdf');
    edit();
    fireEvent.click(screen.getByText('Save & Export'));
    await waitFor(() => expect(saveBlobFile).toHaveBeenCalled());
    const [blob, name] = vi.mocked(saveBlobFile).mock.calls[0];
    expect([await text(blob as Blob), name]).toEqual(['edited in viewer', 'a_crafted.pdf']);
    expect(urls).toHaveLength(1);
  });

  it('exports through Studio when the save button of the viewer is used', async () => {
    open('a.pdf');
    edit();
    await app.save();
    expect(await text(vi.mocked(saveBlobFile).mock.calls[0][0] as Blob)).toBe('edited in viewer');
  });

  it('exports the original file when nothing was edited', async () => {
    open('a.pdf');
    fireEvent.click(screen.getByText('Save & Export'));
    await waitFor(() => expect(saveBlobFile).toHaveBeenCalled());
    expect(saveDocument).not.toHaveBeenCalled();
  });

  it('applies a tool to the edited document', async () => {
    const run = vi.spyOn(processors, 'executeStudioOperation').mockResolvedValue(new Blob(['rotated']));
    open('a.pdf');
    edit();
    fireEvent.click(screen.getAllByRole('button', { name: /rotate/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /^apply/i }));
    await waitFor(() => expect(run).toHaveBeenCalled());
    expect(await text(run.mock.calls[0][0] as Blob)).toBe('edited in viewer');
    await waitFor(async () => expect(await shown()).toBe('rotated'));
    fireEvent.click(screen.getByLabelText('Undo'));
    await waitFor(async () => expect(await shown()).toBe('edited in viewer'));
    run.mockRestore();
  });

  it('undoes edits that are still in the viewer before the tool below them', async () => {
    const run = vi.spyOn(processors, 'executeStudioOperation').mockResolvedValue(new Blob(['rotated']));
    open('a.pdf');
    fireEvent.click(screen.getAllByRole('button', { name: /rotate/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /^apply/i }));
    await waitFor(() => expect(urls).toHaveLength(2));
    edit();
    fireEvent.click(screen.getByLabelText('Undo'));
    await waitFor(() => expect(urls).toHaveLength(3));
    expect(await shown()).toBe('rotated');
    fireEvent.click(screen.getByLabelText('Undo'));
    await waitFor(async () => expect(await shown()).toBe('original a.pdf'));
    run.mockRestore();
  });

  it('keeps edits when another tab is opened, and undoes them as one step', async () => {
    open('a.pdf', 'b.pdf');
    await waitFor(async () => expect(await shown()).toBe('original b.pdf'));
    edit();
    fireEvent.click(screen.getByText('a.pdf'));
    await waitFor(async () => expect(await shown()).toBe('original a.pdf'));
    fireEvent.click(screen.getByText('b.pdf'));
    await waitFor(async () => expect(await shown()).toBe('edited in viewer'));
    fireEvent.click(screen.getByLabelText('Undo'));
    await waitFor(async () => expect(await shown()).toBe('original b.pdf'));
  });

  it('stays on the document when its edits cannot be saved', async () => {
    open('a.pdf', 'b.pdf');
    await waitFor(async () => expect(await shown()).toBe('original b.pdf'));
    edit();
    saveDocument.mockRejectedValue(new Error('save failed'));
    fireEvent.click(screen.getByText('a.pdf'));
    expect(await screen.findByText('save failed')).toBeInTheDocument();
    expect(await shown()).toBe('original b.pdf');
  });

  it('puts the edited document in the ZIP export', async () => {
    const file = vi.spyOn(JSZip.prototype, 'file');
    open('a.pdf', 'b.pdf');
    edit();
    fireEvent.click(screen.getByLabelText(/more export formats/i));
    fireEvent.click(await screen.findByText(/^Export All Documents/));
    await waitFor(() => expect(file).toHaveBeenCalledTimes(2));
    const contents = await Promise.all(file.mock.calls.map((call) => text((call as unknown[])[1] as Blob)));
    expect(contents).toEqual(['original a.pdf', 'edited in viewer']);
    file.mockRestore();
  });

  it('asks before closing a document that was only edited in the viewer', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    open('a.pdf');
    edit();
    fireEvent.keyDown(window, { key: 'F4', ctrlKey: true });
    expect(confirm).toHaveBeenCalled();
    expect(screen.getByText('a.pdf')).toBeInTheDocument();
    confirm.mockRestore();
  });

  it('leaves Ctrl+Z to the viewer while it holds edits', () => {
    open('a.pdf');
    const key = { key: 'z', ctrlKey: true, metaKey: false, target: null, preventDefault: vi.fn() };
    edit();
    keydown!(key);
    expect(key.preventDefault).not.toHaveBeenCalled();
    edits.clear();
    keydown!(key);
    expect(key.preventDefault).toHaveBeenCalled();
  });
});
