import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-english-language-1123-accuracy-spelling-punctuation-grammar';
export const notesAfter = '## Sentence boundary fixes';
export const figures = one('01-fix-a-comma-splice', 'Fixing a comma splice', 'Two main clauses cannot be joined by a comma alone', [
  band([{ m: 'Wrong' }, { b: 'The bell rang, everyone left.', size: 28 }], { tone: 'rust' }),
  down(36),
  table({ head: ['Fix', 'Corrected sentence'], widths: [390, 450], rows: [
    ['1. A full stop', 'The bell rang. Everyone left.'],
    ['2. A comma plus a joining word (and, but, so, yet, or)', 'The bell rang, and everyone left.'],
    ['3. A semicolon', 'The bell rang; everyone left.'],
    ['4. Make one clause subordinate (When, Although, Because)', 'When the bell rang, everyone left.'],
  ], size: 21, colTone: ['plain', 'teal'] }),
], {
  after: '## Sentence boundaries',
  alt: 'A comma splice, "The bell rang, everyone left", corrected four ways: with a full stop, with a comma plus "and", with a semicolon, and by making the first clause subordinate with "When".',
  caption: 'Four correct ways to join or separate two main clauses.',
});
