import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-english-language-1123-directed-writing-article';
export const notesAfter = '## Paragraph recipe';
export const figures = one('01-body-paragraph-recipe', 'Article body: the paragraph recipe', 'One aspect of the issue in each paragraph', [
  steps([
    { title: 'Topic sentence', text: 'moves the argument on' },
    { title: 'Source point', text: 'in your own words, or a brief attributed quotation' },
    { title: 'Development', text: 'an example, a consequence, or a link to readers' },
    { title: 'Evaluation', text: 'how convincing is it, and whose interest does it serve?', tone: 'teal' },
  ], { size: 21 }),
  gap(18),
  band([{ b: 'Around the body' }, 'Open with a headline and a hook.', 'End with a memorable line, not "In conclusion".']),
], {
  after: '## Building the body',
  alt: 'Article body paragraph recipe in order: topic sentence, source point in your own words or a brief attributed quotation, development with an example or consequence, and evaluation. The article opens with a headline and hook and ends with a memorable line.',
  caption: 'Topic sentence, source point, development, evaluation.',
});
