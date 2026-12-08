import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-igcse-english-language-9270-letters-as-literary-non-fiction';
export const notesAfter = '## The two audiences';
const split = (y) => ({ svg: arrow(330, y + 3, 235, y + 43) + arrow(570, y + 3, 665, y + 43), h: 46 });
export const figures = one('01-two-audiences', 'A letter has two audiences', null, [
  band({ b: 'The letter', size: 24 }, { tone: 'cream' }),
  split,
  cols([
    { title: 'The addressee', items: ['who the letter was written to', { m: 'Ask: what does the letter do for them? Comfort, persuade, inform?' }], tone: 'plain' },
    { title: 'You, the exam reader', items: ['you notice more than the letter intends', { m: 'Ask: what does it reveal beyond its intention?' }], tone: 'teal' },
  ], { size: 21 }),
  gap(22),
  band([{ b: 'Example: a postscript asks for a winter coat, "No hurry"' }, 'For the addressee, it plays down the request; for us as readers, it suggests the writer is feeling the cold and is too proud to ask directly.'], { tone: 'plain', size: 21 }),
], {
  after: 'none (revision notes only, not placed on the lesson)',
  alt: 'One letter leads to two readers: the addressee, for whom it comforts, persuades or informs, and the exam reader, who sees what it reveals beyond its intention. A postscript asking for a winter coat, with the words "No hurry", is read both ways.',
  caption: 'Separate what the letter does for its recipient from what it reveals to you.',
});
