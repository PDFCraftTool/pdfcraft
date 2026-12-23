import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

interface Paragraph {
  id: string;
  editable: boolean;
  runs: { text: string }[];
}

interface FindState {
  key: string;
  page: number;
  i: number;
  total: number;
}

interface FindHit {
  paraId: string;
  start: number;
  end: number;
  i: number;
  total: number;
  page: number;
  text: string;
}

interface ScanContext {
  state: { find: FindState | null; paragraphs: Paragraph[]; selection: unknown };
  findStepScan: (needle: string, dir: number) => FindHit | null;
}

const source = readFileSync(resolve('public/direct-pdf-editor/app.js'), 'utf8');
const start = source.indexOf('function findStepScan(needle, dir) {');
const end = source.indexOf('const findNext =', start);
if (start < 0 || end < 0) throw new Error('findStepScan not found in the editor source');
const scanSource = source.slice(start, end);

function createContext(pages: string[][]): ScanContext {
  const state = { find: null as FindState | null, paragraphs: [] as Paragraph[], selection: null as unknown };
  const engine = {
    pageIndex: 0,
    pageCount: pages.length,
    loadPage(index: number) {
      engine.pageIndex = index;
    },
  };
  const pageMatches = (needle: string) => {
    const out: { paraId: string; start: number; end: number }[] = [];
    for (const para of state.paragraphs) {
      const text = para.runs.map((run) => run.text).join('');
      for (let at = text.indexOf(needle); at >= 0; at = text.indexOf(needle, at + needle.length)) {
        out.push({ paraId: para.id, start: at, end: at + needle.length });
      }
    }
    return out;
  };
  const context = {
    state,
    P: () => engine,
    findOptions: () => ({ cs: false, word: false, noAcc: false }),
    pageMatches,
    refreshModel: () => {
      state.paragraphs = pages[engine.pageIndex].map((text, index) => ({
        id: `p${engine.pageIndex}-${index}`,
        editable: true,
        runs: [{ text }],
      }));
    },
    renderPage: () => {},
    drawOverlay: () => {},
    showFindHighlight: () => {},
    updateChrome: () => {},
    paraText: (para: Paragraph) => para.runs.map((run) => run.text).join(''),
  };
  runInNewContext(`${scanSource}\nthis.findStepScan = findStepScan;`, context);
  context.refreshModel();
  const scan = (context as unknown as { findStepScan: ScanContext['findStepScan'] }).findStepScan;
  return { state: context.state, findStepScan: scan };
}

describe('direct PDF editor find scanning', () => {
  it('finds a match that only exists on a later page', () => {
    const ctx = createContext([['alpha only'], ['beta only'], ['gamma delta'], ['more gamma']]);
    const hit = ctx.findStepScan('delta', 1);
    expect(hit?.page).toBe(2);
    expect(hit?.text).toBe('delta');
  });

  it('keeps scanning every page instead of skipping the middle ones', () => {
    const ctx = createContext([['one'], ['two'], ['three'], ['four'], ['five zebra']]);
    const hit = ctx.findStepScan('zebra', 1);
    expect(hit?.page).toBe(4);
  });

  it('wraps forward from the last match to the first one', () => {
    const ctx = createContext([['beta one'], ['none'], ['beta three']]);
    expect(ctx.findStepScan('beta', 1)?.page).toBe(0);
    expect(ctx.findStepScan('beta', 1)?.page).toBe(2);
    expect(ctx.findStepScan('beta', 1)?.page).toBe(0);
  });

  it('wraps backward from the first match to the last one', () => {
    const ctx = createContext([['beta one'], ['none'], ['beta three']]);
    ctx.findStepScan('beta', 1);
    expect(ctx.findStepScan('beta', -1)?.page).toBe(2);
    expect(ctx.findStepScan('beta', -1)?.page).toBe(0);
  });

  it('steps through every match on a page before leaving it', () => {
    const ctx = createContext([['beta beta beta'], ['beta']]);
    expect(ctx.findStepScan('beta', 1)).toMatchObject({ page: 0, i: 0, total: 3 });
    expect(ctx.findStepScan('beta', 1)).toMatchObject({ page: 0, i: 1, total: 3 });
    expect(ctx.findStepScan('beta', 1)).toMatchObject({ page: 0, i: 2, total: 3 });
    expect(ctx.findStepScan('beta', 1)).toMatchObject({ page: 1, i: 0, total: 1 });
    expect(ctx.findStepScan('beta', 1)).toMatchObject({ page: 0, i: 0, total: 3 });
  });
});
