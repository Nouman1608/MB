// Figures for Cambridge O Level Statistics (4040), Lines of best fit (9.2).
// Data are the lesson's Worked example 1: typing practice hours (x) and errors (y) for ten students.
import { C, svg, t } from '../style.mjs';
import { line, dash, rect, note } from '../shapes.mjs';
import { lin, tc, frame, xTicks, yTicks, cross, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-lines-of-best-fit';
const W = 900;
const xsRaw = [3, 8, 1, 6, 10, 4, 7, 2, 9, 5];
const ysRaw = [40, 22, 47, 30, 15, 36, 26, 43, 18, 33];
const pts = xsRaw.map((x, i) => [x, ysRaw[i]]).sort((a, b) => a[0] - b[0]);
const lower = pts.slice(0, 5), upper = pts.slice(5);
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const p1 = [mean(lower.map((p) => p[0])), mean(lower.map((p) => p[1]))];
const p2 = [mean(upper.map((p) => p[0])), mean(upper.map((p) => p[1]))];
const m = (p2[1] - p1[1]) / (p2[0] - p1[0]);
const c = p1[1] - m * p1[0];
const mp = [mean(pts.map((p) => p[0])), mean(pts.map((p) => p[1]))];
if (fx(p1[1], 1) !== '39.8' || fx(p2[1], 1) !== '22.2' || fx(m, 2) !== '-3.52' || fx(c, 2) !== '50.36') throw new Error('line');
if (mp[0] !== 5.5 || mp[1] !== 31 || Math.abs(c + m * mp[0] - 31) > 1e-9) throw new Error('mean point');

function plot() {
  const o = [];
  const x0 = 110, y0 = 510, pw = 680, ph = 360;
  const sx = lin(0, 11, x0, x0 + pw), sy = lin(0, 60, y0, y0 - ph);
  o.push(xTicks(sx, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], y0, { gridTo: y0 - ph }));
  o.push(yTicks(sy, [0, 10, 20, 30, 40, 50, 60], x0, { gridTo: x0 + pw }));
  o.push(frame(x0, y0, pw, ph));
  o.push(tc(x0 + pw / 2, y0 + 62, 'Hours of typing practice, x', { size: 17, weight: 700 }));
  o.push(t(x0 - 70, y0 - ph - 22, 'Errors, y', { size: 17, weight: 700 }));
  // the line y = 50.36 - 3.52x from x = 0.5 to 10.5
  o.push(line(sx(0.5), sy(c + m * 0.5), sx(10.5), sy(c + m * 10.5), C.rust, 4));
  lower.forEach(([x, y]) => o.push(cross(sx(x), sy(y), C.blue, 8, 3.5)));
  upper.forEach(([x, y]) => o.push(cross(sx(x), sy(y), C.tealDark, 8, 3.5)));
  const diamond = (x, y, fill) => `<polygon points="${sx(x)},${sy(y) - 13} ${sx(x) + 13},${sy(y)} ${sx(x)},${sy(y) + 13} ${sx(x) - 13},${sy(y)}" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
  o.push(diamond(p1[0], p1[1], C.mustard));
  o.push(diamond(p2[0], p2[1], C.mustard));
  o.push(`<circle cx="${sx(mp[0])}" cy="${sy(mp[1])}" r="9" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(sx(p1[0]) + 20, sy(p1[1]) - 14, 'lower mean point (3, 39.8)', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(sx(8) + 70, sy(p2[1]) + 56, 'upper mean point (8, 22.2)', { size: 15, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(line(sx(8), sy(p2[1]) + 14, sx(8) + 2, sy(p2[1]) + 40, C.olive, 2));
  o.push(t(sx(mp[0]) + 30, sy(mp[1]) + 62, 'overall mean point (5.5, 31)', { size: 15, weight: 700, fill: C.ink, anchor: 'end' }));
  o.push(line(sx(mp[0]) - 6, sy(mp[1]) + 12, sx(mp[0]) - 12, sy(mp[1]) + 48, C.ink, 2));
  o.push(t(sx(6.6), sy(c + m * 6.6) - 70, 'y = 50.36 − 3.52x', { size: 18, weight: 700, fill: C.rust }));
  // key
  o.push(cross(x0 + 520, 150, C.blue, 7, 3)); o.push(t(x0 + 536, 156, 'lower half', { size: 15 }));
  o.push(cross(x0 + 520, 176, C.tealDark, 7, 3)); o.push(t(x0 + 536, 182, 'upper half', { size: 15 }));
  const n = note(110, 600, 680, [
    'Order by x, split into two halves of five, find each half’s mean point and join them.',
    ['The line passes through the overall mean point (5.5, 31): 50.36 − 3.52 × 5.5 = 31.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 600 + n.height + 36, 'A line of best fit by semi-averages', o.join('\n'));
}

export const figures = [
  { name: '01-semi-averages', after: '## Worked example 1: semi-averages with a check', svg: plot(),
    alt: 'A scatter diagram of hours of typing practice against errors for ten students, with a falling line of best fit y equals 50.36 minus 3.52x. The lower half of the data has mean point (3, 39.8) and the upper half has mean point (8, 22.2); the line joins them and passes through the overall mean point (5.5, 31).',
    caption: 'Semi-averages: the line joins (3, 39.8) and (8, 22.2) and passes through the overall mean point (5.5, 31).' },
];
