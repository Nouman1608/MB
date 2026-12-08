import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'cambridge-a-level-english-literature-9695-paper-1-exam-card-revision-notes';

const sub = '2 hours, 50 marks; no copies of set texts or dictionaries allowed';
let y = top(sub), s = '';
const r = cardRow(y, [
  { head: 'Section A: Drama (25 marks)', body: ['Answer one question.', 'On each set text: (a) or (b).', '(b) is based on a passage printed on the paper.'] },
  { head: 'Section B: Poetry (25 marks)', body: ['Answer one question.', 'On each set text: (a) or (b).', '(b) is based on a poem or passage printed on the paper.'] },
]);
s += r.svg; y += r.h + 20;
s += heading(y, 'Assessment objectives, 25 per cent each'); y += 32;
const o = cardRow(y, [
  { head: 'AO1', body: 'Knowledge and understanding' },
  { head: 'AO2', body: 'Language, form and structure' },
  { head: 'AO3', body: 'Personal response' },
  { head: 'AO4', body: 'Communication' },
], { gap: 12 });
s += o.svg; y += o.h + 20;
s += heading(y, 'Paragraph check'); y += 32;
const c = chain(y, ['Point', 'Evidence', 'Named choice', 'Effect', 'Link to question'], { ag: 24, headSize: 19, fills: Array(5).fill(C.cream) });
s += c.svg; y += c.h;
export const figures = [{ name: '01-paper-1-structure', after: '## Structure', svg: finish('9695 Paper 1: Drama and Poetry', s, y, sub),
  alt: 'Paper 1 is 2 hours and 50 marks with no copies of set texts or dictionaries allowed. Section A Drama and Section B Poetry are 25 marks each: one question from each, choosing (a) or (b), where (b) is based on a passage or poem on the paper. AO1 to AO4 are 25 per cent each. Paragraph check: point, evidence, named choice, effect, link to the question.',
  caption: 'One drama answer and one poetry answer, 25 marks each.' }];
