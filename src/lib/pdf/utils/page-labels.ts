/**
 * Page label helpers
 *
 * A PDF's /PageLabels number tree is keyed by page index: each entry says
 * "from this page index on, label pages like this". Removing a page moves
 * every later page down one index, but the tree keeps its old keys, so each
 * later page takes the label of the page that used to follow it.
 */

import type { PDFDict, PDFDocument, PDFObject } from 'pdf-lib';

type PDFLibModule = typeof import('pdf-lib');

interface LabelRange {
  /** Page index the range starts at */
  start: number;
  /** The range's label dictionary, as stored in the tree (a ref or a dict) */
  value: PDFObject;
  dict: PDFDict;
}

/**
 * Read every (page index, label dictionary) pair of a /PageLabels number
 * tree, whether it is a flat /Nums array or split across /Kids.
 */
function collectLabelRanges(
  pdfLib: PDFLibModule,
  node: PDFDict,
  ranges: LabelRange[],
  seen: Set<PDFDict>
): void {
  if (seen.has(node)) return;
  seen.add(node);

  const nums = node.lookupMaybe(pdfLib.PDFName.of('Nums'), pdfLib.PDFArray);
  if (nums) {
    for (let i = 0; i + 1 < nums.size(); i += 2) {
      const key = nums.lookupMaybe(i, pdfLib.PDFNumber);
      const dict = nums.lookupMaybe(i + 1, pdfLib.PDFDict);
      if (key && dict) {
        ranges.push({ start: key.asNumber(), value: nums.get(i + 1), dict });
      }
    }
  }

  const kids = node.lookupMaybe(pdfLib.PDFName.of('Kids'), pdfLib.PDFArray);
  if (kids) {
    for (let i = 0; i < kids.size(); i++) {
      const kid = kids.lookupMaybe(i, pdfLib.PDFDict);
      if (kid) collectLabelRanges(pdfLib, kid, ranges, seen);
    }
  }
}

/**
 * Rewrite /PageLabels after pages were removed so that every remaining page
 * keeps the label it had before.
 *
 * @param keptPageIndices - Original 0-based indices of the pages that remain,
 *   in their new order.
 */
export function retainPageLabels(
  pdfLib: PDFLibModule,
  doc: PDFDocument,
  keptPageIndices: number[]
): void {
  const { PDFName, PDFDict, PDFNumber } = pdfLib;
  const tree = doc.catalog.lookupMaybe(PDFName.of('PageLabels'), PDFDict);
  if (!tree) return;

  const ranges: LabelRange[] = [];
  collectLabelRanges(pdfLib, tree, ranges, new Set());
  ranges.sort((a, b) => a.start - b.start);
  // A tree that does not label page index 0 is malformed; leave it alone.
  if (ranges.length === 0 || ranges[0].start !== 0) return;

  const rangeFor = (pageIndex: number): LabelRange => {
    let match = ranges[0];
    for (const range of ranges) {
      if (range.start > pageIndex) break;
      match = range;
    }
    return match;
  };

  const nums: (number | PDFObject)[] = [];
  let previousRange: LabelRange | null = null;
  let previousIndex = -1;

  keptPageIndices.forEach((originalIndex, newIndex) => {
    const range = rangeFor(originalIndex);
    // Pages that were neighbours in the same range still count on from one
    // another; anything else needs its own entry.
    if (range !== previousRange || originalIndex !== previousIndex + 1) {
      const offset = originalIndex - range.start;
      let value = range.value;
      // Only numbered styles (/S) carry a counter to advance.
      if (offset > 0 && range.dict.has(PDFName.of('S'))) {
        const start = range.dict.lookupMaybe(PDFName.of('St'), PDFNumber);
        const dict = PDFDict.withContext(doc.context);
        range.dict.entries().forEach(([key, entry]) => dict.set(key, entry));
        dict.set(PDFName.of('St'), PDFNumber.of((start ? start.asNumber() : 1) + offset));
        value = dict;
      }
      nums.push(newIndex, value);
    }
    previousRange = range;
    previousIndex = originalIndex;
  });

  doc.catalog.set(PDFName.of('PageLabels'), doc.context.obj({ Nums: nums }));
}
