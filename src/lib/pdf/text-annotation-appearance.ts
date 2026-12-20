import type { PDFDict, PDFDocument, PDFRef } from 'pdf-lib';
import { withBasePath } from '@/lib/utils/path';

/** The parts of a fontkit font used here. */
interface OutlineFont {
  unitsPerEm: number;
  hasGlyphForCodePoint(codePoint: number): boolean;
  glyphForCodePoint(codePoint: number): {
    advanceWidth: number;
    bbox: { minX: number; minY: number; maxX: number; maxY: number };
    path: { commands: { command: string; args: number[] }[] };
  };
}

// Line metrics of the PDF.js free text editor, in font sizes.
const LINE_HEIGHT = 1.35;
const LINE_ASCENT = 1;

const PATH_OPERATORS: Record<string, string> = {
  moveTo: 'm',
  lineTo: 'l',
  bezierCurveTo: 'c',
  closePath: 'h',
};

const num = (value: number) => String(Math.round(value * 1000) / 1000);
const hex = (value: number, digits: number) => value.toString(16).padStart(digits, '0').toUpperCase();

async function loadCjkFont(): Promise<OutlineFont> {
  const response = await fetch(withBasePath('/fonts/NotoSansSC-Regular.ttf'));
  if (!response.ok) throw new Error('Unable to load the text annotation font.');
  const fontkit = await import('@pdf-lib/fontkit');
  return (fontkit.default || fontkit).create(
    new Uint8Array(await response.arrayBuffer())
  ) as unknown as OutlineFont;
}

/**
 * Type 3 fonts that hold only the glyphs a document uses. Each font
 * takes 255 characters; more characters open another font.
 */
class GlyphFonts {
  private readonly chars: string[] = [];
  private readonly refs: PDFRef[] = [];

  constructor(private readonly pdf: PDFDocument, private readonly source: OutlineFont) {}

  supports(text: string) {
    return Array.from(text).every((c) => c === '\n' || this.source.hasGlyphForCodePoint(c.codePointAt(0)!));
  }

  width(text: string) {
    return Array.from(text).reduce((sum, c) => sum + this.glyph(c).advanceWidth, 0) / this.source.unitsPerEm;
  }

  /** Text operators that show one line at the given font size. */
  show(text: string, size: number) {
    let font = -1;
    let codes = '';
    const operators: string[] = [];
    const flush = () => {
      if (codes) operators.push(`/F${font} ${num(size)} Tf <${codes}> Tj`);
      codes = '';
    };
    for (const c of Array.from(text)) {
      let index = this.chars.indexOf(c);
      if (index < 0) index = this.chars.push(c) - 1;
      const next = Math.floor(index / 255);
      if (next !== font) flush();
      font = next;
      codes += hex((index % 255) + 1, 2);
    }
    flush();
    return operators.join(' ');
  }

  /** Font resources; the fonts themselves are written by finish(). */
  resources() {
    const fonts: Record<string, PDFRef> = {};
    const count = Math.ceil(this.chars.length / 255);
    while (this.refs.length < count) this.refs.push(this.pdf.context.nextRef());
    this.refs.forEach((ref, i) => { fonts[`F${i}`] = ref; });
    return { Font: fonts };
  }

  finish() {
    const { context } = this.pdf;
    const scale = 1 / this.source.unitsPerEm;
    this.refs.forEach((ref, i) => {
      const chars = this.chars.slice(i * 255, (i + 1) * 255);
      const glyphs = chars.map((c) => this.glyph(c));
      const names = chars.map((_, n) => `g${n + 1}`);
      const boxes = glyphs.map(({ bbox }) =>
        [bbox.minX, bbox.minY, bbox.maxX, bbox.maxY].map((v) => (Number.isFinite(v) ? v : 0)));
      const procs: Record<string, PDFRef> = {};
      glyphs.forEach((glyph, n) => {
        const path = glyph.path.commands.map(({ command, args }) =>
          [...args.map(num), PATH_OPERATORS[command]].join(' '));
        procs[names[n]] = context.register(context.flateStream(
          [`${num(glyph.advanceWidth)} 0 ${boxes[n].map(num).join(' ')} d1`, ...path, 'f'].join('\n')));
      });
      const unicode = chars.map((c, n) => {
        const units = Array.from({ length: c.length }, (_, u) => hex(c.charCodeAt(u), 4)).join('');
        return `1 beginbfchar\n<${hex(n + 1, 2)}> <${units}>\nendbfchar`;
      });
      const toUnicode = context.register(context.flateStream([
        '/CIDInit /ProcSet findresource begin 12 dict begin begincmap',
        '/CMapName /PDFCraftText def /CMapType 2 def',
        '1 begincodespacerange <00> <FF> endcodespacerange',
        ...unicode,
        'endcmap CMapName currentdict /CMap defineresource pop end end',
      ].join('\n')));
      context.assign(ref, context.obj({
        Type: 'Font',
        Subtype: 'Type3',
        FontBBox: [0, 1, 2, 3].map((k) =>
          (k < 2 ? Math.min : Math.max)(...boxes.map((box) => box[k]))),
        FontMatrix: [scale, 0, 0, scale, 0, 0],
        CharProcs: procs,
        Encoding: { Type: 'Encoding', Differences: [1, ...names] },
        FirstChar: 1,
        LastChar: chars.length,
        Widths: glyphs.map((glyph) => glyph.advanceWidth),
        Resources: {},
        ToUnicode: toUnicode,
      }));
    });
  }

  private glyph(c: string) {
    return this.source.glyphForCodePoint(c.codePointAt(0)!);
  }
}

// Text space of each annotation rotation: matrix and top left corner.
const ROTATIONS: Record<number, (r: number[]) => { matrix: number[]; x: number; top: number }> = {
  0: ([x1, , , y2]) => ({ matrix: [1, 0, 0, 1], x: x1, top: y2 }),
  90: ([x1, y1]) => ({ matrix: [0, 1, -1, 0], x: y1, top: -x1 }),
  180: ([, y1, x2]) => ({ matrix: [-1, 0, 0, -1], x: -x2, top: -y1 }),
  270: ([, , x2, y2]) => ({ matrix: [0, -1, 1, 0], x: -y2, top: x2 }),
};

/**
 * Gives free text annotations without an appearance one that carries
 * its own glyphs, so that every PDF program shows the same text.
 * Text with characters outside the bundled font is left as it is.
 */
export async function addTextAppearances(
  bytes: Uint8Array,
  loadFont: () => Promise<OutlineFont> = loadCjkFont
): Promise<Uint8Array> {
  const { PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName, PDFNumber, PDFString } = await import('pdf-lib');
  const pdf = await PDFDocument.load(bytes, { updateMetadata: false });
  const { context } = pdf;

  const textOf = (dict: PDFDict, key: string) => {
    const value = dict.lookup(PDFName.of(key));
    return value instanceof PDFString || value instanceof PDFHexString ? value.decodeText() : '';
  };
  const pending: PDFDict[] = [];
  for (const page of pdf.getPages()) {
    const annots = page.node.Annots();
    for (let i = 0; i < (annots?.size() ?? 0); i++) {
      const annot = annots!.lookup(i);
      if (
        annot instanceof PDFDict &&
        annot.lookup(PDFName.of('Subtype')) === PDFName.of('FreeText') &&
        !annot.has(PDFName.of('AP')) &&
        textOf(annot, 'Contents')
      ) pending.push(annot);
    }
  }
  if (pending.length === 0) return bytes;

  const fonts = new GlyphFonts(pdf, await loadFont());
  const drawn: { annot: PDFDict; rect: number[]; content: string }[] = [];
  for (const annot of pending) {
    const text = textOf(annot, 'Contents').replace(/\r\n?/g, '\n');
    const style = /([\d.]+)\s+Tf\s*(.*)$/.exec(textOf(annot, 'DA'));
    const rect = annot.lookup(PDFName.of('Rect'), PDFArray).asRectangle();
    const rotate = annot.lookup(PDFName.of('Rotate'));
    const place = ROTATIONS[rotate instanceof PDFNumber ? rotate.asNumber() : 0];
    if (!style || !place || !fonts.supports(text)) continue;

    const box = [rect.x, rect.y, rect.x + rect.width, rect.y + rect.height];
    const { matrix, x, top } = place(box);
    const [w, h] = matrix[0] ? [rect.width, rect.height] : [rect.height, rect.width];
    const lines = text.split('\n');
    const size = Number(style[1]);
    const fit = Math.min(
      1,
      w / Math.max(size * Math.max(...lines.map((line) => fonts.width(line))), 0.01),
      h / (size * LINE_HEIGHT * lines.length)
    );
    drawn.push({
      annot,
      rect: box,
      content: [
        `q ${matrix.join(' ')} 0 0 cm BT ${style[2]}`,
        `${num(x)} ${num(top - size * fit * LINE_ASCENT)} Td`,
        lines.map((line) => fonts.show(line, size * fit)).join(`\n0 ${num(-size * fit * LINE_HEIGHT)} Td\n`),
        'ET Q',
      ].join('\n'),
    });
  }

  if (drawn.length === 0) return bytes;

  const resources = context.register(context.obj(fonts.resources()));
  for (const { annot, rect, content } of drawn) {
    const form = context.register(context.flateStream(content, {
      Type: 'XObject',
      Subtype: 'Form',
      BBox: rect,
      Matrix: [1, 0, 0, 1, -rect[0], -rect[1]],
      Resources: resources,
    }));
    annot.set(PDFName.of('AP'), context.obj({ N: form }));
  }
  fonts.finish();
  return pdf.save({ updateFieldAppearances: false });
}
