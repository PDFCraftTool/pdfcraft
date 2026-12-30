/**
 * PDF Organize Processor
 * Requirements: 5.1
 * 
 * Implements PDF page reordering functionality using pdf-lib.
 * Supports drag-drop page reorder with preview.
 */

import type {
  ProcessInput,
  ProcessOutput,
  ProgressCallback,
} from '@/types/pdf';
import type { PDFDocument } from 'pdf-lib';
import { PDFErrorCode } from '@/types/pdf';
import { BasePDFProcessor } from '../processor';
import { loadPdfLib } from '../loader';
import { retainPageLabels } from '../utils/page-labels';

type PDFLibModule = typeof import('pdf-lib');
type PageOrderResolver = (totalPages: number) => number[] | string;

/**
 * Organize options for page reordering
 */
export interface OrganizeOptions {
  /** New page order (1-based page numbers) */
  pageOrder: number[];
}

/**
 * Default organize options
 */
const DEFAULT_ORGANIZE_OPTIONS: OrganizeOptions = {
  pageOrder: [],
};

/**
 * Organize PDF Processor
 * Reorders pages in a PDF document based on specified order.
 */
export class OrganizePDFProcessor extends BasePDFProcessor {
  /**
   * Process a PDF file and reorder its pages
   */
  async process(
    input: ProcessInput,
    onProgress?: ProgressCallback
  ): Promise<ProcessOutput> {
    this.reset();
    this.onProgress = onProgress;

    const { files, options } = input;
    if (files.length !== 1) {
      return this.createFileCountError(files.length);
    }

    const organizeOptions: OrganizeOptions = {
      ...DEFAULT_ORGANIZE_OPTIONS,
      ...(options as Partial<OrganizeOptions>),
    };
    if (!Array.isArray(organizeOptions.pageOrder) || organizeOptions.pageOrder.length === 0) {
      return this.createErrorOutput(
        PDFErrorCode.INVALID_OPTIONS,
        'Page order is required for organizing.',
        'Please specify the new page order.'
      );
    }

    const pageOrder = organizeOptions.pageOrder;
    return this.runOrganize(files[0], () => pageOrder, false);
  }

  /**
   * Process Studio Organize options (preset sort modes or a custom sequence).
   * Kept separate from the numeric pageOrder contract used by other callers.
   */
  async processStudio(
    input: ProcessInput,
    onProgress?: ProgressCallback
  ): Promise<ProcessOutput> {
    this.reset();
    this.onProgress = onProgress;

    const { files, options } = input;
    if (files.length !== 1) {
      return this.createFileCountError(files.length);
    }

    const unsupportedOptionError = validateUnsupportedStudioOptions(options);
    if (unsupportedOptionError) {
      return this.createErrorOutput(
        PDFErrorCode.INVALID_OPTIONS,
        unsupportedOptionError
      );
    }

    return this.runOrganize(
      files[0],
      (totalPages) => resolveStudioPageOrder(options, totalPages),
      true
    );
  }

  private createFileCountError(fileCount: number): ProcessOutput {
    return this.createErrorOutput(
      PDFErrorCode.INVALID_OPTIONS,
      'Exactly 1 PDF file is required for organizing.',
      `Received ${fileCount} file(s).`
    );
  }

  private async runOrganize(
    file: File,
    resolveOrder: PageOrderResolver,
    isStudio: boolean
  ): Promise<ProcessOutput> {
    try {
      this.updateProgress(5, 'Loading PDF library...');

      const pdfLib = await loadPdfLib();

      if (this.checkCancelled()) {
        return this.createErrorOutput(
          PDFErrorCode.PROCESSING_CANCELLED,
          'Processing was cancelled.'
        );
      }

      this.updateProgress(10, 'Loading source PDF...');

      const arrayBuffer = await file.arrayBuffer();

      // Load the source PDF
      let sourcePdf;
      try {
        sourcePdf = await pdfLib.PDFDocument.load(arrayBuffer, {
          ignoreEncryption: false,
        });
      } catch (error) {
        if (error instanceof Error && error.message.includes('encrypt')) {
          return this.createErrorOutput(
            PDFErrorCode.PDF_ENCRYPTED,
            'The PDF file is encrypted.',
            'Please decrypt the file before organizing.'
          );
        }
        throw error;
      }

      const totalPages = sourcePdf.getPageCount();
      this.updateProgress(20, `Source PDF has ${totalPages} pages.`);

      const resolvedOrder = resolveOrder(totalPages);
      if (typeof resolvedOrder === 'string') {
        return this.createErrorOutput(
          PDFErrorCode.INVALID_PAGE_RANGE,
          resolvedOrder,
          `The PDF has ${totalPages} pages.`
        );
      }
      const pageOrder = resolvedOrder;

      // Validate page order
      const validationError = validatePageOrder(pageOrder, totalPages);
      if (validationError) {
        return this.createErrorOutput(
          PDFErrorCode.INVALID_PAGE_RANGE,
          validationError,
          `The PDF has ${totalPages} pages.`
        );
      }

      if (this.checkCancelled()) {
        return this.createErrorOutput(
          PDFErrorCode.PROCESSING_CANCELLED,
          'Processing was cancelled.'
        );
      }

      // Studio's full-permutation reorder uses the in-place pdf-lib path so
      // document structure survives. All other orders keep the existing engine.
      if (isStudio && isFullPermutationPageOrder(pageOrder, totalPages)) {
        if (isIdentityPageOrder(pageOrder, totalPages)) {
          this.updateProgress(100, 'Complete!');
          const blob = new Blob([new Uint8Array(arrayBuffer)], { type: 'application/pdf' });
          return this.createSuccessOutput(blob, generateOrganizedFilename(file.name), {
            pageCount: totalPages,
            originalPageCount: totalPages,
          });
        }
        return await this.reorderFullPermutation(pdfLib, sourcePdf, file, pageOrder, totalPages);
      }

      return await this.extractOrFallback(sourcePdf, file, pageOrder, totalPages);
    } catch (error) {
      return this.createErrorOutput(
        PDFErrorCode.PROCESSING_FAILED,
        'Failed to organize PDF file.',
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }

  private async reorderFullPermutation(
    pdfLib: PDFLibModule,
    sourcePdf: PDFDocument,
    file: File,
    pageOrder: number[],
    totalPages: number
  ): Promise<ProcessOutput> {
    this.updateProgress(30, 'Rearranging pages...');

    const sourcePages = sourcePdf.getPages();

    // Moving retained leaves changes their parents. Materialize inherited
    // entries on the leaves first so inherited attributes survive the move.
    const { PDFName, PDFPageLeaf } = pdfLib;
    for (const page of sourcePages) {
      for (const entry of PDFPageLeaf.InheritableEntries) {
        const key = PDFName.of(entry);
        if (!page.node.get(key)) {
          const value = page.node.getInheritableAttribute(key);
          if (value) page.node.set(key, value);
        }
      }
    }

    const orderedPages = pageOrder.map(pageNum => sourcePages[pageNum - 1]);
    for (let i = totalPages - 1; i >= 0; i--) {
      sourcePdf.removePage(i);
    }
    orderedPages.forEach(page => sourcePdf.addPage(page));
    retainPageLabels(pdfLib, sourcePdf, pageOrder.map(pageNum => pageNum - 1));

    this.updateProgress(90, 'Saving reorganized PDF...');

    const pdfBytes = await sourcePdf.save({ useObjectStreams: true });
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });

    this.updateProgress(100, 'Complete!');

    return this.createSuccessOutput(blob, generateOrganizedFilename(file.name), {
      pageCount: pageOrder.length,
      originalPageCount: totalPages,
    });
  }

  private async extractOrFallback(
    sourcePdf: PDFDocument,
    file: File,
    pageOrder: number[],
    totalPages: number
  ): Promise<ProcessOutput> {
    this.updateProgress(30, 'Creating new document...');

    // Try to use PyMuPDF for high-fidelity organizing
    try {
      const { loadPyMuPDF } = await import('../pymupdf-loader');
      const pymupdf = await loadPyMuPDF();

      if (pymupdf && typeof pymupdf.extractPages === 'function') {
        this.updateProgress(40, 'Using high-fidelity engine for organizing...');
        // extractPages can be used for organizing too by passing the new page order
        const blob = await pymupdf.extractPages(file, pageOrder);

        this.updateProgress(100, 'Complete!');
        const outputFilename = generateOrganizedFilename(file.name);

        return this.createSuccessOutput(blob, outputFilename, {
          pageCount: pageOrder.length,
          originalPageCount: totalPages,
        });
      } else {
        throw new Error('PyMuPDF extract/organize not available');
      }
    } catch (pymupdfErr) {
      console.warn('PyMuPDF organize failed or not available, falling back to pdf-lib:', pymupdfErr);

      // Fallback to pdf-lib. Reorder inside the source document instead of
      // copying pages into a new one, so forms, outlines, links, attachments,
      // page labels and metadata are kept. A page used more than once keeps
      // the original for its first occurrence and gets a copy for the rest.
      const sourcePages = sourcePdf.getPages();
      const used = new Set<number>();
      const orderedPages = [];

      for (let i = 0; i < pageOrder.length; i++) {
        if (this.checkCancelled()) {
          return this.createErrorOutput(
            PDFErrorCode.PROCESSING_CANCELLED,
            'Processing was cancelled.'
          );
        }

        const pageNum = pageOrder[i];
        const pageIndex = pageNum - 1; // Convert to 0-based index

        this.updateProgress(
          30 + (i * 60 / pageOrder.length),
          `Arranging page ${pageNum}...`
        );

        if (used.has(pageIndex)) {
          const [copiedPage] = await sourcePdf.copyPages(sourcePdf, [pageIndex]);
          orderedPages.push(copiedPage);
        } else {
          used.add(pageIndex);
          orderedPages.push(sourcePages[pageIndex]);
        }
      }

      for (let i = totalPages - 1; i >= 0; i--) {
        sourcePdf.removePage(i);
      }
      orderedPages.forEach(page => sourcePdf.addPage(page));

      this.updateProgress(90, 'Saving reorganized PDF...');

      // Save the new PDF
      const pdfBytes = await sourcePdf.save({ useObjectStreams: true });
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });

      this.updateProgress(100, 'Complete!');

      // Generate output filename
      const outputFilename = generateOrganizedFilename(file.name);

      return this.createSuccessOutput(blob, outputFilename, {
        pageCount: pageOrder.length,
        originalPageCount: totalPages,
      });
    }
  }

  /**
   * Get accepted file types for organize processor
   */
  protected getAcceptedTypes(): string[] {
    return ['application/pdf'];
  }
}

/**
 * Studio Organize no longer exposes rotation or deletion controls. Reject
 * non-default legacy payloads instead of silently returning a reorder-only PDF.
 */
function validateUnsupportedStudioOptions(options: Record<string, unknown>): string | null {
  const rotateAll = options.rotateAll;
  if (rotateAll !== undefined && rotateAll !== null && rotateAll !== 0) {
    return 'Organize only reorders pages here. Use the Rotate PDF tool to rotate pages.';
  }

  const deletePages = options.deletePages;
  if (deletePages !== undefined && deletePages !== null && deletePages !== '') {
    const isEmptyText = typeof deletePages === 'string' && deletePages.trim() === '';
    if (!isEmptyText) {
      return 'Organize only reorders pages here. Use the Delete Pages tool to delete pages.';
    }
  }

  return null;
}

/**
 * Resolve the Studio sort mode / custom expression using the PDF's actual page count.
 */
function resolveStudioPageOrder(
  options: Record<string, unknown>,
  totalPages: number
): number[] | string {
  const { sortMode, customOrder } = options;

  if (sortMode !== undefined && typeof sortMode !== 'string') {
    return 'Page sort mode must be text.';
  }
  if (sortMode === undefined) {
    if (customOrder !== undefined) {
      return parseCustomPageOrder(customOrder, totalPages);
    }
    return 'Page order is required for organizing.';
  }

  switch (sortMode) {
    case 'original':
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    case 'reverse':
      return Array.from({ length: totalPages }, (_, index) => totalPages - index);
    case 'odd-first':
    case 'even-first': {
      const oddPages: number[] = [];
      const evenPages: number[] = [];
      for (let page = 1; page <= totalPages; page++) {
        (page % 2 === 1 ? oddPages : evenPages).push(page);
      }
      return sortMode === 'odd-first'
        ? [...oddPages, ...evenPages]
        : [...evenPages, ...oddPages];
    }
    case 'custom':
      return parseCustomPageOrder(customOrder, totalPages);
    default:
      return `Unsupported page sort mode: ${sortMode}`;
  }
}

/**
 * Parse a custom 1-based page sequence such as "3-4, 1, 3".
 * Preserves user order and repeats; ranges are inclusive and must be ascending.
 */
function parseCustomPageOrder(input: unknown, totalPages: number): number[] | string {
  if (input === undefined || input === null) {
    return 'Custom page order is required.';
  }
  if (typeof input !== 'string') {
    return 'Custom page order must be text.';
  }

  const expression = input.trim();
  if (!expression) {
    return 'Custom page order is required.';
  }

  const order: number[] = [];
  for (const rawPart of expression.split(',')) {
    const part = rawPart.trim();
    if (!part) {
      return `Invalid page order near "${rawPart}".`;
    }

    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part);
    if (!match) {
      return `Invalid page number or range "${part}".`;
    }

    const start = Number(match[1]);
    const end = match[2] === undefined ? start : Number(match[2]);
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end)) {
      return `Invalid page number or range "${part}".`;
    }
    if (start < 1 || (match[2] !== undefined && end < start)) {
      return match[2] === undefined
        ? `Page number must be at least 1. Found ${start}.`
        : `Invalid page range "${part}".`;
    }
    if (end > totalPages) {
      return `Page ${end} exceeds total pages (${totalPages}).`;
    }

    for (let page = start; page <= end; page++) {
      order.push(page);
    }
  }

  return order;
}

function isFullPermutationPageOrder(pageOrder: number[], totalPages: number): boolean {
  if (pageOrder.length !== totalPages) return false;
  const seen = new Set<number>();
  for (const pageNum of pageOrder) {
    if (seen.has(pageNum)) return false;
    seen.add(pageNum);
  }
  return seen.size === totalPages;
}

function isIdentityPageOrder(pageOrder: number[], totalPages: number): boolean {
  return (
    pageOrder.length === totalPages &&
    pageOrder.every((pageNum, index) => pageNum === index + 1)
  );
}

/**
 * Validate page order array
 */
function validatePageOrder(pageOrder: number[], totalPages: number): string | null {
  if (pageOrder.length === 0) {
    return 'Page order cannot be empty.';
  }

  for (let i = 0; i < pageOrder.length; i++) {
    const pageNum = pageOrder[i];

    if (!Number.isInteger(pageNum)) {
      return `Invalid page number at position ${i + 1}: ${pageNum}`;
    }

    if (pageNum < 1) {
      return `Page number must be at least 1. Found ${pageNum} at position ${i + 1}.`;
    }

    if (pageNum > totalPages) {
      return `Page ${pageNum} exceeds total pages (${totalPages}).`;
    }
  }

  return null;
}

/**
 * Get filename without extension
 */
function getFileNameWithoutExtension(filename: string): string {
  const lastDot = filename.lastIndexOf('.');
  if (lastDot === -1) return filename;
  return filename.slice(0, lastDot);
}

/**
 * Generate a filename for the organized PDF
 */
function generateOrganizedFilename(originalName: string): string {
  const baseName = getFileNameWithoutExtension(originalName);
  return `${baseName}_organized.pdf`;
}

/**
 * Create a new instance of the organize processor
 */
export function createOrganizeProcessor(): OrganizePDFProcessor {
  return new OrganizePDFProcessor();
}

/**
 * Organize a PDF file (convenience function)
 */
export async function organizePDF(
  file: File,
  pageOrder: number[],
  onProgress?: ProgressCallback
): Promise<ProcessOutput> {
  const processor = createOrganizeProcessor();
  return processor.process(
    {
      files: [file],
      options: { pageOrder },
    },
    onProgress
  );
}
