import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-english-language-1123-question-3b-short-response';
export const notesAfter = '## Four-step method';
export const figures = one('01-four-step-method', 'Question 3b: a four-step method', '5 marks · implicit meanings and attitudes in Text B', [
  steps([
    { title: 'Target', text: 'whose attitude, towards what?' },
    { title: 'Clues', text: 'two or three short phrases from Text B' },
    { title: 'Name and prove', text: 'precise attitude word + brief quotation + how the wording shows it', tone: 'teal' },
    { title: 'Turn', text: 'note any change or qualification' },
  ], { size: 21 }),
  gap(18),
  band([{ b: '3a asks: what does the text say?' }, { b: '3b asks: what does the text suggest?' }]),
], {
  after: '## A four-step method',
  alt: 'Four steps for Question 3b in order: find the target, gather two or three short clues, name the attitude and prove it with a brief quotation and explanation, and check for a change or qualification.',
  caption: 'Target, clues, name and prove, turn.',
});
