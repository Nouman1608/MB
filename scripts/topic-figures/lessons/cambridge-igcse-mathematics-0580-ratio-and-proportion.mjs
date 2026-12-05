// Cambridge IGCSE Mathematics 0580 ratio and proportion: the notes' "find one part" table for the ratio 4 : 9 (total 91, 9-share 63, difference 35, one part = 7).
import { C, S, fig, t, rect, line, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-ratio-and-proportion';
export const needles = ['91 ÷ 13 = 7', '63 ÷ 9 = 7', '35 ÷ 5 = 7'];
ck(4 + 9, 13); ck(91 / 13, 7); ck(63 / 9, 7); ck(35 / 5, 7); ck(9 - 4, 5); ck(4 * 7 + 9 * 7, 91); ck(4 * 7, 28); ck(9 * 7, 63); ck(63 - 28, 35);
const x0 = 60, pw = 60, y0 = 190, bh = 56;
const o = [];
for (let i = 0; i < 13; i++) o.push(rect(x0 + i * pw, y0, pw, bh, i < 4 ? C.tealLight : C.cream, C.ink, 2.5));
o.push(t(x0 + 2 * pw, y0 - 14, '4 parts', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(x0 + 8.5 * pw, y0 - 14, '9 parts', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
for (let i = 0; i < 13; i++) o.push(t(x0 + (i + 0.5) * pw, y0 + 35, '7', { size: 22, anchor: 'middle', fill: C.muted }));
o.push(t(x0 + 2 * pw, y0 + bh + 34, '4 × 7 = 28', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(x0 + 8.5 * pw, y0 + bh + 34, '9 × 7 = 63', { size: 21, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(line(x0, y0 + bh + 54, x0 + 13 * pw, y0 + bh + 54, C.ink, 2.5), line(x0, y0 + bh + 46, x0, y0 + bh + 62, C.ink, 2.5), line(x0 + 13 * pw, y0 + bh + 46, x0 + 13 * pw, y0 + bh + 62, C.ink, 2.5));
o.push(t(450, y0 + bh + 88, 'total 91 = 13 parts', { size: 20, weight: 700, anchor: 'middle' }));
o.push(steps(60, 380, 780, 'Three ways to find one part (ratio 4 : 9)', [
  ['given the total: 91 ÷ 13 = 7 per part', {}],
  ['given one share (the 9-share is 63): 63 ÷ 9 = 7', {}],
  ['given the difference (35): 35 ÷ 5 = 7', {}],
], { size: 20 }).svg);
export const figures = [fig('01-find-one-part', '## Dividing a quantity in a given ratio',
  S(570, 'Sharing 91 in the ratio 4 : 9', o.join('\n')),
  'A bar of 13 equal parts, 4 shaded as the first share and 9 as the second, each part worth 7. The shares are 4 × 7 = 28 and 9 × 7 = 63, totalling 91. Below, three ways to find one part: 91 ÷ 13 = 7 from the total, 63 ÷ 9 = 7 from one share, and 35 ÷ 5 = 7 from the difference.',
  'Ratio 4 : 9 has 13 parts. One part is 7 whether found from the total (91 ÷ 13), one share (63 ÷ 9) or the difference (35 ÷ 5).')];
