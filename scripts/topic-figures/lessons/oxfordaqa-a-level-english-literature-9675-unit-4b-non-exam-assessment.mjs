import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'oxfordaqa-a-level-english-literature-9675-unit-4b-non-exam-assessment';

const sub = 'a suggested plan for about 1,400 words';
let y = top(sub), s = '';
// bar drawn to scale: 840 px = 1,400 words
let x = 30;
for (const [label, words, fill] of [['Intro', 120, C.cream], ['Section 1', 290, C.teal], ['Section 2', 290, C.tealLight], ['Section 3', 290, C.teal], ['Section 4', 290, C.tealLight], ['End', 120, C.cream]]) {
  const w = (840 * words) / 1400;
  s += `<rect x="${x}" y="${y}" width="${w}" height="84" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += t(x + w / 2, y + 36, label, { size: label.length > 5 ? 20 : 18, weight: 700, anchor: 'middle' }) + t(x + w / 2, y + 66, `${words}`, { size: 19, anchor: 'middle' });
  x += w;
}
y += 84;
s += t(30, y + 28, 'Intro: the view and your line of argument', { size: 18, fill: C.muted }) + t(870, y + 28, 'End: your judgement', { size: 18, fill: C.muted, anchor: 'end' });
y += 54;
s += heading(y, 'Inside each section'); y += 32;
const c = chain(y, ['Claim', 'Evidence', 'Method and effect', 'Context', 'Alternative reading', 'Link to task'], { ag: 20, headSize: 18, fills: Array(6).fill(C.tealLight) });
s += c.svg; y += c.h + 18;
const f = strip(y, 'Two essays of 1,250 to 1,500 words, each 25 marks, on one poetry text and one prose text.');
s += f.svg; y += f.h;
export const figures = [{ name: '01-essay-plan', after: '### Structure', svg: finish('Unit 4b: planning one essay', s, y, sub),
  alt: 'A suggested essay of about 1,400 words drawn to scale: introduction 120 words, four sections of 290 words each and conclusion 120 words. Each section follows claim, evidence, method and effect, context, alternative reading and link to the task. There are two essays of 1,250 to 1,500 words, 25 marks each.',
  caption: 'A suggested word plan; each essay must stay within 1,250 to 1,500 words.' }];
