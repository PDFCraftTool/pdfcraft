import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

const dir = join(process.cwd(), 'messages');
const strings = (file: string): Record<string, string> =>
  JSON.parse(readFileSync(join(dir, file), 'utf8')).tools.pageNumbers;
const english = strings('en.json');

describe('first numbered page messages', () => {
  it.each(readdirSync(dir).filter(f => f.endsWith('.json') && f !== 'en.json'))('does not copy the English text into %s', (file) => {
    const local = strings(file);
    for (const key of ['firstNumberedPage', 'firstNumberedPageHint', 'pageNotNumbered']) {
      // A missing key falls back to English; an empty one would not
      expect(local[key], key).not.toBe(english[key]);
      expect(local[key], key).not.toBe('');
    }
  });
});
