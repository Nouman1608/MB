import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'oxfordaqa-a-level-english-literature-9675-unit-4a-examination';

const sub = 'a suggested plan for the 2 hours 30 minutes';
let y = top(sub), s = '';
// timing bar drawn to scale: 840 px = 150 minutes
let x = 30;
for (const [label, mins, fill] of [['', 10, C.cream], ['Section A: prose', 65, C.teal], ['Section B: poetry', 65, C.tealLight], ['', 10, C.cream]]) {
  const w = (840 * mins) / 150;
  s += `<rect x="${x}" y="${y}" width="${w}" height="76" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
  if (label) s += t(x + w / 2, y + 32, label, { size: 20, weight: 700, anchor: 'middle' }) + t(x + w / 2, y + 60, `${mins} minutes (25 marks)`, { size: 18, anchor: 'middle' });
  else s += t(x + w / 2, y + 45, `${mins}`, { size: 20, weight: 700, anchor: 'middle' });
  x += w;
}
y += 76;
s += t(30, y + 26, '10: reading and planning', { size: 17, fill: C.muted }) + t(870, y + 26, '10: checking', { size: 17, fill: C.muted, anchor: 'end' });
y += 52;
s += heading(y, 'Paragraph pattern for both answers'); y += 32;
const c = chain(y, ['Claim', 'Quotation', 'Method', 'Effect', 'Other reading', 'Link'], { ag: 22, headSize: 19, fills: Array(6).fill(C.tealLight) });
s += c.svg; y += c.h + 18;
const f = strip(y, 'The two questions use different areas: childhood; war; women and men; race, class and culture.');
s += f.svg; y += f.h;
export const figures = [{ name: '01-timing-and-paragraph', after: '## Time planning', svg: finish('Unit 4a: time and paragraph plan', s, y, sub),
  alt: 'A suggested 150-minute plan drawn to scale: 10 minutes reading and planning, 65 minutes on Section A prose, 65 minutes on Section B poetry and 10 minutes checking. Paragraph pattern: claim, quotation, method, effect, other reading, link. The two questions use different areas.',
  caption: 'The two questions carry equal marks, so give them equal time. The timing is a suggestion.' }];
