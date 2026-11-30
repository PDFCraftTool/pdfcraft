import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { StudioDirectEditor } from '@/components/studio/StudioDirectEditor';
import { executeStudioOperation } from '@/components/studio/studio-processors';

describe('Studio direct editor', () => {
  it('accepts saved PDF bytes only from its own same-origin iframe', async () => {
    const onSave = vi.fn();
    render(<StudioDirectEditor file={new Blob(['original'])} name="document.pdf" locale="en" onSave={onSave} onClose={vi.fn()} />);
    const iframe = screen.getByTitle('Direct PDF editor') as HTMLIFrameElement;
    const bytes = new Uint8Array([37, 80, 68, 70]);
    fireEvent(window, new MessageEvent('message', { origin: 'https://untrusted.example', source: iframe.contentWindow, data: { type: 'PDFCRAFT_SAVE_SUCCESS', bytes } }));
    fireEvent(window, new MessageEvent('message', { origin: window.location.origin, source: window, data: { type: 'PDFCRAFT_SAVE_SUCCESS', bytes } }));
    expect(onSave).not.toHaveBeenCalled();
    fireEvent(window, new MessageEvent('message', { origin: window.location.origin, source: iframe.contentWindow, data: { type: 'PDFCRAFT_SAVE_SUCCESS', bytes } }));
    await waitFor(() => expect(onSave).toHaveBeenCalledOnce());
    expect(onSave.mock.calls[0][0]).toBeInstanceOf(Blob);
    expect(onSave.mock.calls[0][0].size).toBe(4);
  });

  it('does not create an edit when the editor saves unchanged', () => {
    const onSave = vi.fn();
    render(<StudioDirectEditor file={new Blob(['original'])} name="document.pdf" locale="en" onSave={onSave} onClose={vi.fn()} />);
    const iframe = screen.getByTitle('Direct PDF editor') as HTMLIFrameElement;
    fireEvent(window, new MessageEvent('message', { origin: window.location.origin, source: iframe.contentWindow, data: { type: 'PDFCRAFT_SAVE_SUCCESS', bytes: null } }));
    expect(onSave).toHaveBeenCalledWith(null);
  });

  it('never falls back to flattening when called as a processor', async () => {
    await expect(executeStudioOperation(new File(['%PDF'], 'test.pdf', { type: 'application/pdf' }), 'edit-pdf')).rejects.toThrow('direct editor');
  });
});
