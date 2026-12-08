import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-igcse-english-language-9270-questions-on-pairs-of-texts';
export const notesAfter = '## The grid';
export const figures = one('01-comparison-grid', 'The comparison grid', 'Each row becomes one integrated paragraph', [
  table({ head: ['Row', 'Text 1', 'Text 2'], widths: [220, 310, 310], rows: [
    [{ b: 'Perspective' }, 'viewpoint', 'viewpoint'],
    [{ b: 'Method 1' }, 'method + quotation', 'method + quotation'],
    [{ b: 'Method 2' }, 'method + quotation', 'method + quotation'],
    [{ b: 'Effect' }, 'effect', 'effect'],
  ], size: 21 }),
  gap(24),
  band({ b: 'Three balance rules' }, { tone: 'cream', size: 22 }),
  gap(12),
  steps([
    { title: 'Name both texts in every topic sentence' },
    { title: 'Give each text its own evidence in every paragraph' },
    { title: 'Finish each paragraph with what the comparison shows' },
  ], { arrows: false, size: 19 }),
], {
  after: '## The comparison grid',
  alt: 'A grid with columns for Text 1 and Text 2 and rows for perspective, two methods with quotations, and effect. Below it, three balance rules: name both texts, give each its own evidence, and finish each paragraph with what the comparison shows.',
  caption: 'Fill the grid, then keep both texts in balance as you write.',
});
