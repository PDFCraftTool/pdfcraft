import { readFileSync } from 'node:fs';
import fontkit from '@pdf-lib/fontkit';
import { PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName, PDFRawStream, PDFString, decodePDFRawStream } from 'pdf-lib';
import { describe, expect, it, vi } from 'vitest';
import { addTextAppearances } from '@/lib/pdf/text-annotation-appearance';

const font = fontkit.create(readFileSync('public/fonts/NotoSansSC-Regular.ttf'));
const loadFont = vi.fn(async () => font as never);

async function withText(text: string, extra: Record<string, unknown> = {}) {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([400, 300]);
  const annot = pdf.context.register(pdf.context.obj({
    Type: 'Annot', Subtype: 'FreeText', Rect: [50, 100, 250, 160],
    DA: PDFString.of('/Helv 20 Tf 1 0 0 rg'), Contents: PDFHexString.fromText(text), ...extra,
  } as never));
  page.node.set(PDFName.of('Annots'), pdf.context.obj([annot]));
  return pdf.save();
}

async function appearance(bytes: Uint8Array) {
  const pdf = await PDFDocument.load(bytes);
  const annot = pdf.getPage(0).node.Annots()!.lookup(0, PDFDict);
  const form = annot.lookupMaybe(PDFName.of('AP'), PDFDict)?.lookup(PDFName.of('N')) as PDFRawStream | undefined;
  if (!form) return null;
  const fonts = form.dict.lookup(PDFName.of('Resources'), PDFDict).lookup(PDFName.of('Font'), PDFDict);
  return {
    content: new TextDecoder().decode(decodePDFRawStream(form).decode()),
    fonts: fonts.keys().map((key) => fonts.lookup(key, PDFDict)),
  };
}

describe('addTextAppearances', () => {
  it('draws Chinese text with embedded glyphs in the annotation color and size', async () => {
    const saved = await addTextAppearances(await withText('王小明\nABC'), loadFont);
    const result = (await appearance(saved))!;
    expect(result.content).toContain('1 0 0 rg');
    expect(result.content).toContain('/F0 20 Tf <010203> Tj');
    expect(result.content).toContain('/F0 20 Tf <040506> Tj');
    expect(result.fonts[0].lookup(PDFName.of('Subtype'))).toBe(PDFName.of('Type3'));
    expect(result.fonts[0].lookup(PDFName.of('Widths'), PDFArray).size()).toBe(6);
    expect(saved.length).toBeLessThan(30_000);
  });

  it('shrinks text that is wider than its box', async () => {
    const result = (await appearance(await addTextAppearances(await withText('王'.repeat(20)), loadFont)))!;
    expect(result.content).toContain('/F0 10 Tf');
  });

  it('opens another font after 255 different characters', async () => {
    const text = Array.from({ length: 300 }, (_, i) => String.fromCodePoint(0x4e00 + i)).join('');
    const result = (await appearance(await addTextAppearances(await withText(text), loadFont)))!;
    expect(result.fonts).toHaveLength(2);
    expect(result.content).toContain('/F1');
  });

  it('keeps existing appearances and unsupported characters unchanged', async () => {
    const existing = await withText('王', { AP: {} });
    loadFont.mockClear();
    expect(await addTextAppearances(existing, loadFont)).toBe(existing);
    expect(loadFont).not.toHaveBeenCalled();
    expect(await appearance(await addTextAppearances(await withText('สวัสดี'), loadFont))).toBeNull();
  });
});
