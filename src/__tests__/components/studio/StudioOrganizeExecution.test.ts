import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import {
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFHexString,
  PDFName,
  PDFNumber,
  PDFPageTree,
  PDFString,
} from 'pdf-lib';
import { StudioToolDrawer } from '@/components/studio/StudioToolDrawer';
import { executeStudioOperation } from '@/components/studio/studio-processors';
import { OrganizePDFProcessor } from '@/lib/pdf/processors/organize';

async function createPdf(pageCount = 5): Promise<{ file: File; bytes: Uint8Array }> {
  const pdf = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) {
    pdf.addPage([200 + i, 300]);
  }
  const bytes = new Uint8Array(await pdf.save());
  const file = new File([bytes], 'source.pdf', { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', { value: async () => bytes.slice().buffer });
  return { file, bytes: bytes.slice() };
}

async function createNestedPdf(): Promise<File> {
  const pdf = await PDFDocument.create();
  const widths = [325, 335, 345];
  const root = PDFPageTree.withContext(pdf.context);
  const rootRef = pdf.context.register(root);
  const groupRefs = widths.map((width) => {
    const page = pdf.addPage([width, 300]);
    page.node.delete(PDFName.of('MediaBox'));
    page.node.delete(PDFName.of('Resources'));
    page.node.delete(PDFName.of('CropBox'));
    page.node.delete(PDFName.of('Rotate'));

    const group = PDFPageTree.withContext(pdf.context, rootRef);
    const groupRef = pdf.context.register(group);
    page.node.setParent(groupRef);
    group.set(PDFName.of('Kids'), pdf.context.obj([page.ref]));
    group.set(PDFName.of('Count'), pdf.context.obj(1));
    group.set(PDFName.of('MediaBox'), pdf.context.obj([0, 0, width, 300]));
    group.set(PDFName.of('CropBox'), pdf.context.obj([0, 0, 300, 280]));
    group.set(PDFName.of('Rotate'), pdf.context.obj(90));
    group.set(PDFName.of('Resources'), pdf.context.obj({ ProcSet: ['PDF', 'Text'] }));
    return groupRef;
  });
  root.set(PDFName.of('Kids'), pdf.context.obj(groupRefs));
  root.set(PDFName.of('Count'), pdf.context.obj(widths.length));
  pdf.catalog.set(PDFName.of('Pages'), rootRef);
  pdf.catalog.set(
    PDFName.of('PageLabels'),
    pdf.context.obj({ Nums: [0, { S: 'D', P: PDFHexString.fromText('Page-'), St: 1 }] })
  );

  const bytes = new Uint8Array(await pdf.save());
  const file = new File([bytes], 'nested.pdf', { type: 'application/pdf' });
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

function pageLabels(pdf: PDFDocument): string[] {
  const nums = pdf.catalog.lookup(PDFName.of('PageLabels'), PDFDict).lookup(PDFName.of('Nums'), PDFArray);
  const labels: string[] = [];
  for (let i = 0; i < nums.size(); i += 2) {
    const start = nums.lookup(i, PDFNumber).asNumber();
    const dict = nums.lookup(i + 1, PDFDict);
    const next = i + 2 < nums.size() ? nums.lookup(i + 2, PDFNumber).asNumber() : pdf.getPageCount();
    const prefix = dict.lookupMaybe(PDFName.of('P'), PDFString, PDFHexString)?.decodeText() ?? '';
    const first = dict.lookupMaybe(PDFName.of('St'), PDFNumber)?.asNumber() ?? 1;
    for (let page = start; page < Math.min(next, pdf.getPageCount()); page++) {
      labels[page] = `${prefix}${first + page - start}`;
    }
  }
  return labels;
}

describe('Studio organize page order execution', () => {
  it('applies 2-96,1,97 from the real drawer through Studio execution', async () => {
    const { file, bytes } = await createPdf(97);
    let output: Blob | null = null;
    const onApply = vi.fn(async (toolId: string, options: Record<string, any>) => {
      output = await executeStudioOperation(file, toolId, options);
    });

    render(
      React.createElement(StudioToolDrawer, {
        toolId: 'organize-pdf',
        onClose: vi.fn(),
        onApply,
        isApplying: false,
        locale: 'zh',
      })
    );

    expect(screen.queryByText(/统一旋转页面|Rotate All Pages/)).not.toBeInTheDocument();
    expect(screen.queryByText(/剔除页码|Delete Pages/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '自定义序列' }));
    fireEvent.change(screen.getByPlaceholderText(/1-3, 5/), { target: { value: '2-96,1,97' } });
    fireEvent.click(screen.getByRole('button', { name: /应用更改/ }));

    await waitFor(() => expect(output).not.toBeNull());
    expect(await pageWidths(output as unknown as Blob)).toEqual([
      ...Array.from({ length: 95 }, (_, i) => 201 + i),
      200,
      296,
    ]);
    expect(new Uint8Array(await file.arrayBuffer())).toEqual(bytes);
  });

  it('does not replay stale Organize options after switching the drawer to Multi-Tool', async () => {
    const { file, bytes } = await createPdf(4);
    const onApply = vi.fn().mockResolvedValue(undefined);
    const baseProps = {
      onClose: vi.fn(),
      onApply,
      isApplying: false,
      locale: 'zh',
    };

    const { rerender } = render(
      React.createElement(StudioToolDrawer, { ...baseProps, toolId: 'organize-pdf' })
    );
    fireEvent.click(screen.getByRole('button', { name: '自定义序列' }));
    fireEvent.change(screen.getByPlaceholderText(/1-3, 5/), { target: { value: '3,1' } });

    rerender(React.createElement(StudioToolDrawer, { ...baseProps, toolId: 'pdf-multi-tool' }));
    fireEvent.click(screen.getByRole('button', { name: /应用更改/ }));

    await waitFor(() => expect(onApply).toHaveBeenCalledTimes(1));
    const [toolId, options] = onApply.mock.calls[0];
    expect(toolId).toBe('pdf-multi-tool');

    // The real switched drawer payload carries stale Organize fields; dispatch
    // isolation must stop Multi-Tool from replaying the previous sequence.
    await expect(
      executeStudioOperation(file, 'pdf-multi-tool', { ...options, reversePages: true })
    ).rejects.toThrow(/Page order is required/);
    expect(new Uint8Array(await file.arrayBuffer())).toEqual(bytes);
  });

  it('preserves nested inherited page attributes and reordered labels for a full permutation', async () => {
    const file = await createNestedPdf();
    const blob = await executeStudioOperation(file, 'organize-pdf', {
      sortMode: 'custom',
      customOrder: '3,1,2',
    });
    const pdf = await PDFDocument.load(await blobBytes(blob));
    const pages = pdf.getPages();
    expect(pages.map(page => page.getMediaBox().width)).toEqual([345, 325, 335]);
    expect(pages.map(page => page.getCropBox().width)).toEqual([300, 300, 300]);
    expect(pages.map(page => page.getRotation().angle)).toEqual([90, 90, 90]);
    for (const page of pages) {
      expect(page.node.Resources()).toBeDefined();
    }
    expect(pageLabels(pdf)).toEqual(['Page-3', 'Page-1', 'Page-2']);
  });

  it('returns byte-identical originals for identity orders and applies preset and custom orders', async () => {
    const { file, bytes } = await createPdf(5);

    const original = await executeStudioOperation(file, 'organize-pdf', {
      sortMode: 'original',
      customOrder: '',
    });
    expect(await blobBytes(original)).toEqual(bytes);

    const customIdentity = await executeStudioOperation(file, 'organize-pdf', {
      sortMode: 'custom',
      customOrder: '1-5',
    });
    expect(await blobBytes(customIdentity)).toEqual(bytes);

    const reversed = await executeStudioOperation(file, 'organize-pdf', { sortMode: 'reverse' });
    expect(await pageWidths(reversed)).toEqual([204, 203, 202, 201, 200]);

    const oddFirst = await executeStudioOperation(file, 'organize-pdf', { sortMode: 'odd-first' });
    expect(await pageWidths(oddFirst)).toEqual([200, 202, 204, 201, 203]);

    const evenFirst = await executeStudioOperation(file, 'organize-pdf', { sortMode: 'even-first' });
    expect(await pageWidths(evenFirst)).toEqual([201, 203, 200, 202, 204]);

    // Range plus repeat plus omitted pages 2 and 5.
    const custom = await executeStudioOperation(file, 'organize-pdf', {
      sortMode: 'custom',
      customOrder: '3-4, 1, 3',
    });
    expect(await pageWidths(custom)).toEqual([202, 203, 200, 202]);
  });

  it('validates custom input safely and preserves numeric order compatibility', async () => {
    const { file, bytes } = await createPdf(3);

    const invalidCustomOrders = ['', '1,,2', '1-', 'a', '3-1', '0', '99999999999999999999', '1-4'];
    for (const customOrder of invalidCustomOrders) {
      await expect(
        executeStudioOperation(file, 'organize-pdf', { sortMode: 'custom', customOrder })
      ).rejects.toThrow();
    }

    await expect(
      executeStudioOperation(file, 'organize-pdf', { sortMode: 'custom', customOrder: 3 })
    ).rejects.toThrow(/must be text/);
    await expect(
      executeStudioOperation(file, 'organize-pdf', {
        sortMode: 'custom',
        customOrder: { trim: () => '1-2' },
      })
    ).rejects.toThrow(/must be text/);
    await expect(
      executeStudioOperation(file, 'organize-pdf', { sortMode: 3, customOrder: '1-2' })
    ).rejects.toThrow(/must be text/);

    // Explicit numeric order wins, even with invalid custom input alongside it.
    const numeric = await executeStudioOperation(file, 'organize-pdf', {
      pageOrder: [3, 1, 2],
      sortMode: 'custom',
      customOrder: 3,
    });
    expect(await pageWidths(numeric)).toEqual([202, 200, 201]);

    await expect(
      executeStudioOperation(file, 'organize-pdf', {
        pageOrder: '3,1,2',
        sortMode: 'custom',
        customOrder: '3,1,2',
      })
    ).rejects.toThrow(/Page order is required/);

    // Defensive legacy option rejection applies only to Studio Organize.
    await expect(
      executeStudioOperation(file, 'organize-pdf', { sortMode: 'original', rotateAll: 90 })
    ).rejects.toThrow(/Rotate PDF/);
    await expect(
      executeStudioOperation(file, 'organize-pdf', { sortMode: 'original', deletePages: '2' })
    ).rejects.toThrow(/Delete Pages/);

    const processor = new OrganizePDFProcessor();
    const numericResult = await processor.process({
      files: [file],
      options: { pageOrder: [2, 1, 3], rotateAll: 90, deletePages: '2' },
    });
    expect(numericResult.success).toBe(true);
    expect(await pageWidths(numericResult.result as Blob)).toEqual([201, 200, 202]);

    const outOfBounds = await processor.process({
      files: [file],
      options: { pageOrder: [1, 4] },
    });
    expect(outOfBounds.success).toBe(false);
    const empty = await processor.process({
      files: [file],
      options: { pageOrder: [] },
    });
    expect(empty.success).toBe(false);
    expect(new Uint8Array(await file.arrayBuffer())).toEqual(bytes);
  });
});
