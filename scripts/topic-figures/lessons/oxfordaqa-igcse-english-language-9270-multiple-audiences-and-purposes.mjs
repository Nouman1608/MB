import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-igcse-english-language-9270-multiple-audiences-and-purposes';
export const notesAfter = '## Kinds of multiple audience';
export const figures = one('01-kinds-of-audience', 'Five kinds of multiple audience', 'Spot the kind, then meet its demand', [
  table({ head: ['Kind', 'Example', 'Demand'], widths: [250, 295, 295], rows: [
    [{ b: 'Two named groups' }, 'residents and local businesses', 'address each group’s concerns'],
    [{ b: 'Primary and secondary' }, 'a letter to the council, also published', 'formal and clear'],
    [{ b: 'Expert and non-expert' }, 'a science magazine for students and teachers', 'explain without talking down'],
    [{ b: 'Sympathetic and sceptical' }, 'supporters and doubters', 'encourage one, answer the other'],
    [{ b: 'Different ages' }, 'children and parents', 'friendly, but respectful to adults'],
  ], size: 21 }),
], {
  after: '## Kinds of multiple audience',
  alt: 'Table of five kinds of multiple audience with an example and demand for each: two named groups, primary and secondary readers, expert and non-expert, sympathetic and sceptical, and different ages.',
  caption: 'Each mix of readers makes its own demand on the writing.',
});
