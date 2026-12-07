import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'cambridge-a-level-english-literature-9695-paper-2-exam-card-revision-notes';

const sub = '2 hours, 50 marks; no copies of set texts or dictionaries allowed';
let y = top(sub), s = '';
const r = cardRow(y, [
  { head: 'Section A: Prose (25 marks)', body: ['One question on a prose set text.', '(a) an essay, or', '(b) a passage-based question.'] },
  { head: 'Section B: Unseen (25 marks)', body: ['One question from a choice of two, each on a previously unseen text.', 'Authors and dates are not given.', 'Background knowledge is not expected.'] },
]);
s += r.svg; y += r.h + 20;
const f = strip(y, 'Passages cover two of the three categories: prose, poetry and drama. All were originally written in English.', { head: 'The unseen texts' });
s += f.svg; y += f.h + 20;
s += heading(y, 'Paragraph check'); y += 32;
const c = chain(y, ['Point', 'Short evidence', 'Named choice', 'Effect', 'Link to question or argument'], { ag: 24, headSize: 19, fills: Array(5).fill(C.tealLight) });
s += c.svg; y += c.h;
export const figures = [{ name: '01-paper-2-structure', after: '## Structure', svg: finish('9695 Paper 2: Prose and Unseen', s, y, sub),
  alt: 'Paper 2 is 2 hours and 50 marks, with no copies of set texts or dictionaries allowed. Section A Prose (25 marks) is one question on a set text, either an essay or passage-based. Section B Unseen (25 marks) is one question from two, with no authors or dates given. Unseen passages cover two of prose, poetry and drama. Paragraph check: point, short evidence, named choice, effect, link.',
  caption: 'One set-text prose answer and one unseen answer, 25 marks each.' }];
