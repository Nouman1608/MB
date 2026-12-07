import { one, table, steps, band, cols, down, gap, box, u, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-urdu-language-3248-exercise-3-extended-writing-exercise';
export const notesAfter = '## Paragraph map for about 200 words';
export const figures = one('01-paragraph-map', 'Paragraph map for about 200 words', 'Check purpose, format and audience first', [
  cols([
    { title: 'Purpose', items: ['Why am I writing?'], tone: 'cream' },
    { title: 'Format', items: ['What form?'], tone: 'cream' },
    { title: 'Audience', items: ['Who will read it?'], tone: 'cream' },
  ], { size: 20, align: 'middle' }),
  gap(20),
  table({ head: ['Part', 'Words (approx.)'], widths: [520, 320], rows: [
    [{ b: 'Opening' }, '20 to 30'],
    [{ b: 'Prompt 1' }, '50 to 60'],
    [{ b: 'Prompt 2' }, '50 to 60'],
    [{ b: 'Prompt 3' }, '40 to 50'],
    [{ b: 'Closing' }, '20 to 30'],
  ], size: 22, tones: ['plain', 'teal', 'teal', 'teal', 'plain'] }),
  gap(18),
  band('Develop each prompt with a reason or example', { tone: 'plain' }),
], {
  after: '## Planning in five minutes',
  alt: 'Plan for the extended writing task: first identify purpose, format and audience, then write an opening of 20 to 30 words, three prompt paragraphs of 50 to 60, 50 to 60 and 40 to 50 words, and a closing of 20 to 30 words.',
  caption: 'Purpose, format and audience first; then five parts making about 200 words.',
});
