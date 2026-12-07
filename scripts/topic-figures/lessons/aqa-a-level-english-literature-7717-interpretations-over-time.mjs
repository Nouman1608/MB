import { C, svg, t, arrow, cardRow, cardsFig, tableFig, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'aqa-a-level-english-literature-7717-interpretations-over-time';

let y = top(), s = '';
const r = cardRow(y, [
  { head: 'Counts', fill: C.teal, body: [
    'A reading from the text’s first reception set against a later reading',
    'A reading shaped by a critical movement that arose after the text, with the change explained',
    'A later rewriting used as evidence of how the text came to be read differently',
  ] },
  { head: 'Does not count', fill: C.sand, body: [
    'Two modern critics who simply disagree (not enough on their own)',
    'A list of critics’ names with no explanation of change',
  ] },
]);
s += r.svg; y += r.h + 20;
s += heading(y, 'Paragraph frame'); y += 32;
const st = steps(y, [
  { head: 'State a reading and its moment' },
  { head: 'Explain why readers then saw the text that way' },
  { head: 'Introduce a later reading and its moment' },
  { head: 'Explain what changed', body: 'values, critical method, historical awareness' },
  { head: 'Use the change as evidence for your own judgement', fill: C.cream, edge: C.olive },
], { gap: 30 });
s += st.svg; y += st.h;
export const figures = [{ name: '01-what-counts-over-time', after: '## Different critics or different times?', svg: finish('Does it count as “over time”?', s, y),
  alt: 'Counts: a first-reception reading set against a later one; a reading from a critical movement that arose after the text, with the change explained; a later rewriting used as evidence of changed reading. Does not count: two modern critics who disagree, on their own, or a list of critics with no explanation of change. Paragraph frame: reading and moment, why, later reading and moment, what changed, your judgement.',
  caption: 'The difference must come from different moments in the text’s reception, and you must explain the change.' }];
