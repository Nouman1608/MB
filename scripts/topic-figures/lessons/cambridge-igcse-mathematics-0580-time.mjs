// Cambridge IGCSE Mathematics 0580 time: the notes' "count on" duration, 08 47 to 14 12.
import { C, S, fig, t, line, dot, halo, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-time';
export const needles = ['08 47', '14 12', '5 h 25 min'];
const m1 = 60 - 47, m3 = 12; ck(m1, 13); ck(m1 + 5 * 60 + m3, 5 * 60 + 25);
const pts = [[110, '08 47'], [310, '09 00'], [610, '14 00'], [790, '14 12']];
const y = 250;
const o = [];
o.push(line(80, y, 830, y, C.ink, 4));
const steps_ = [['13 min', 0, C.tealDark], ['5 h', 1, C.rust], ['12 min', 2, C.olive]];
for (const [lab, i, col] of steps_) {
  const a = pts[i][0], b = pts[i + 1][0];
  o.push(`<path d="M${a} ${y - 24} L${a} ${y - 44} L${b} ${y - 44} L${b} ${y - 24}" fill="none" stroke="${col}" stroke-width="3.5"/>`);
  o.push(t((a + b) / 2, y - 58, lab, { size: 22, weight: 700, anchor: 'middle', fill: col }));
}
for (const [x, lab] of pts) { o.push(dot(x, y, C.mustard, 9)); o.push(t(x, y + 40, lab, { size: 22, weight: 700, anchor: 'middle' })); }
o.push(`<path d="M${pts[0][0]} ${y + 80} L${pts[0][0]} ${y + 100} L${pts[3][0]} ${y + 100} L${pts[3][0]} ${y + 80}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
o.push(t(450, y + 134, 'total 5 h 25 min', { size: 26, weight: 700, anchor: 'middle', fill: C.ink }));
export const figures = [fig('01-count-on', '## Time intervals',
  S(440, 'Counting on from 08 47 to 14 12', o.join('\n')),
  'A time line with four points: 08 47, 09 00, 14 00 and 14 12. The steps between them are 13 minutes, 5 hours and 12 minutes, giving a total of 5 hours 25 minutes.',
  'Count on: 08 47 to 09 00 is 13 min, 09 00 to 14 00 is 5 h, 14 00 to 14 12 is 12 min; total 5 h 25 min.')];
