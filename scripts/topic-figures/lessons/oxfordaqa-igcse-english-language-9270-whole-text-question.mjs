import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-igcse-english-language-9270-whole-text-question';
export const notesAfter = '## The margin-word method';
const words = [['Section 1', 'afraid'], ['Section 2', 'steadied'], ['Section 3', 'inherited']];
const row = (y) => {
  let s = '';
  words.forEach(([sec, w], i) => {
    const x = 30 + i * 300;
    s += box(x, y, 240, 100, 'cream') + t(x + 120, y + 36, sec, { size: 20, anchor: 'middle', fill: C.muted }) + t(x + 120, y + 76, w, { size: 28, weight: 700, anchor: 'middle' });
    if (i < 2) s += arrow(x + 246, y + 50, x + 294, y + 50);
  });
  return { svg: s, h: 100 };
};
export const figures = one('01-margin-words', 'The margin-word method', 'One word per section, then read them in order', [
  row,
  gap(20),
  band([{ b: 'Overview (from this example)' }, 'Fear becomes understanding, and the writer becomes like her grandfather.'], { tone: 'teal', size: 21 }),
  down(36),
  table({ head: ['Then build', 'What it holds'], widths: [240, 600], rows: [
    [{ b: 'Three stages' }, 'beginning, shift, ending: point + short quotation + method + link'],
    [{ b: 'Judgement' }, 'for "to what extent": which reading the whole text supports, and why'],
  ], size: 21 }),
], {
  after: '## Preparing while you read',
  alt: 'Example margin words for three sections, afraid, steadied, inherited, lead to an overview that fear becomes understanding and the writer becomes like her grandfather. The answer then moves through beginning, shift and ending, with a judgement where asked.',
  caption: 'Margin words show the journey of the text and give you an overview.',
});
