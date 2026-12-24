import { addTextAppearances } from './text-annotation-appearance';

/** The parts of the embedded PDF.js viewer that PDFCraft pages use. */
interface ViewerWindow {
  PDFViewerApplication?: {
    pdfDocument?: {
      annotationStorage: {
        serializable: { map?: Map<string, unknown> | null };
        resetModified(): void;
      };
      saveDocument(): Promise<Uint8Array>;
    } | null;
    save?: () => Promise<void>;
  };
  pdfcraftViewer?: { commitEditing(): void };
}

const viewerOf = (frame: HTMLIFrameElement | null) =>
  (frame?.contentWindow ?? null) as unknown as ViewerWindow | null;

const storageOf = (viewer: ViewerWindow | null) =>
  viewer?.PDFViewerApplication?.pdfDocument?.annotationStorage;

// The storage also lists annotations that were only selected;
// serializable holds the changed ones.
const editsOf = (viewer: ViewerWindow | null) =>
  Array.from(storageOf(viewer)?.serializable.map?.values() ?? []);

/** Whether a key press belongs to an edit made in the viewer. */
export function isEditingInViewer(frame: HTMLIFrameElement | null, target: EventTarget | null): boolean {
  return Boolean((target as HTMLElement | null)?.isContentEditable) || editsOf(viewerOf(frame)).length > 0;
}

/** Whether text, drawings or form values were added in the viewer. */
export function hasViewerEdits(frame: HTMLIFrameElement | null): boolean {
  const viewer = viewerOf(frame);
  viewer?.pdfcraftViewer?.commitEditing();
  if (editsOf(viewer).length > 0) return true;
  // Lets the viewer close or reload without a "leave page" question.
  storageOf(viewer)?.resetModified();
  return false;
}

/** The viewer's document with its edits, or null without edits. */
export async function saveViewerEdits(frame: HTMLIFrameElement | null): Promise<Blob | null> {
  if (!hasViewerEdits(frame)) return null;
  const viewer = viewerOf(frame);
  const pdf = viewer!.PDFViewerApplication!.pdfDocument!;
  const edits = editsOf(viewer);
  // Typed arrays of the frame belong to another realm; copy them.
  let bytes = new Uint8Array(await pdf.saveDocument());
  const needsGlyphs = edits.some((item) => {
    const text = (item as { value?: unknown } | null)?.value;
    return typeof text === 'string' && /[^\u0000-ÿ]/.test(text);
  });
  if (needsGlyphs) {
    try {
      bytes = new Uint8Array(await addTextAppearances(bytes));
    } catch (error) {
      // The text itself is saved; only its embedded glyphs are missing.
      console.warn('Could not embed glyphs for viewer text:', error);
    }
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

/** Sends the viewer's own save button to the embedding page. */
export function onViewerSave(frame: HTMLIFrameElement | null, save: () => Promise<void>) {
  const app = viewerOf(frame)?.PDFViewerApplication;
  if (app) app.save = save;
}
