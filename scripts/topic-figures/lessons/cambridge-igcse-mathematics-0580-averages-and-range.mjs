// Cambridge IGCSE Mathematics 0580 9.3 averages and range: the notes' 11-value quartile reminder.
import { C, S, fig, t, rect, line, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-averages-and-range';
export const needles = ['4, 6, 7, 8, 10, 11, 13, 14, 15, 18, 21'];
const d = [4, 6, 7, 8, 10, 11, 13, 14, 15, 18, 21];
const n = d.length; ck(n, 11);
const pos = { lq: (n + 1) / 4, med: (n + 1) / 2, uq: (3 * (n + 1)) / 4 }; ck(pos.lq, 3); ck(pos.med, 6); ck(pos.uq, 9);
const LQ = d[pos.lq - 1], M = d[pos.med - 1], UQ = d[pos.uq - 1]; ck(LQ, 7); ck(M, 11); ck(UQ, 15); ck(UQ - LQ, 8);
const o = [];
const bx = 50, bw = 74, y = 230, hh = 70;
o.push(t(bx, 120, 'Ordered data, n = 11 (position numbers below the boxes)', { size: 19, fill: C.muted }));
d.forEach((v, i) => {
  const hi = [pos.lq - 1, pos.med - 1, pos.uq - 1].includes(i);
  o.push(rect(bx + i * bw, y, bw - 6, hh, hi ? C.cream : '#ffffff', hi ? C.olive : C.ink, hi ? 4 : 2.5, 6));
  o.push(t(bx + i * bw + (bw - 6) / 2, y + 45, String(v), { size: 26, weight: 700, anchor: 'middle' }));
  o.push(t(bx + i * bw + (bw - 6) / 2, y + hh + 28, `${i + 1}`, { size: 16, anchor: 'middle', fill: C.muted }));
});
const cx = (p) => bx + (p - 1) * bw + (bw - 6) / 2;
[[pos.lq, 'LQ = 7', C.tealDark], [pos.med, 'median = 11', C.olive], [pos.uq, 'UQ = 15', C.tealDark]].forEach(([p, s, col]) => {
  o.push(line(cx(p), y - 6, cx(p), y - 34, col, 3));
  o.push(t(cx(p), y - 44, s, { size: 20, weight: 700, anchor: 'middle', fill: col }));
});
const yy = y + hh + 52;
o.push(`<path d="M${cx(3)},${yy} L${cx(3)},${yy + 16} L${cx(9)},${yy + 16} L${cx(9)},${yy}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round"/>`);
o.push(t((cx(3) + cx(9)) / 2, yy + 48, 'IQR = UQ − LQ = 15 − 7 = 8', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(bx, yy + 100, 'LQ at (n + 1) ÷ 4, median at (n + 1) ÷ 2, UQ at 3(n + 1) ÷ 4: positions 3, 6 and 9.', { size: 18, fill: C.muted }));
export const figures = [fig('01-quartiles-from-a-list', '## (Extended) Quartiles and the interquartile range',
  S(500, 'Quartiles and the IQR from a list', o.join('\n')),
  'Eleven ordered values 4, 6, 7, 8, 10, 11, 13, 14, 15, 18 and 21 in boxes. The 3rd value 7 is the lower quartile, the 6th value 11 is the median, the 9th value 15 is the upper quartile, and the interquartile range is 15 minus 7 equals 8.',
  'Ordered list of 11 values: lower quartile at the 3rd position (7), median at the 6th (11), upper quartile at the 9th (15); IQR = 15 − 7 = 8.')];
