// Figures for Cambridge O Level Statistics (4040), Understanding of seasonal variation (10.2).
// Data are the lesson's Worked example 1: quarterly garden furniture sales ($ thousand), three years.
import { C, svg, t } from '../style.mjs';
import { line, dot, rect, note } from '../shapes.mjs';
import { lin, tc, frame, yTicks, fx, cross } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-understanding-of-seasonal-variation';
const W = 900;
const sales = [64, 40, 52, 88, 70, 44, 57, 95, 75, 49, 62, 100];
// 4-point totals, centred moving averages (centred = neighbouring totals / 8)
const tot = [];
for (let i = 0; i + 4 <= sales.length; i++) tot.push(sales.slice(i, i + 4).reduce((a, b) => a + b, 0));
if (tot.join() !== '244,250,254,259,266,271,276,281,286') throw new Error('totals');
const cma = []; // centred MA for periods index 2..9 (Year 1 Q3 .. Year 3 Q2)
for (let i = 0; i + 1 < tot.length; i++) cma.push((tot[i] + tot[i + 1]) / 8);
const indiv = { 0: [], 1: [], 2: [], 3: [] }; // by quarter index (Q1=0)
cma.forEach((m, k) => { const p = k + 2; indiv[p % 4].push(sales[p] - m); });
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const means = [0, 1, 2, 3].map((q) => mean(indiv[q]));
if (means.join() !== '5.625,-21.75,-9.9375,25.8125') throw new Error('means ' + means.join());
if (fx(means.reduce((a, b) => a + b, 0), 2) !== '-0.25') throw new Error('sum');

function chart() {
  const o = [];
  const x0 = 120, y0 = 360, pw = 640, ph = 0;
  const sy = lin(-30, 30, 530, 150);
  const qx = (q) => 220 + q * 150;
  o.push(yTicks(sy, [-30, -20, -10, 0, 10, 20, 30], x0, { gridTo: x0 + pw }));
  o.push(line(x0, sy(0), x0 + pw, sy(0), C.ink, 3));
  o.push(line(x0, 150, x0, 530, C.ink, 3));
  o.push(t(x0 - 70, 128, 'Actual − moving average ($ thousand)', { size: 17, weight: 700 }));
  ['Q1', 'Q2', 'Q3', 'Q4'].forEach((q, i) => o.push(tc(qx(i), 566, q, { size: 18, weight: 700 })));
  means.forEach((m, q) => {
    const x = qx(q);
    const top = Math.min(sy(0), sy(m)), h = Math.abs(sy(m) - sy(0));
    o.push(rect(x - 34, top, 68, h, m > 0 ? C.teal : '#f0c4ae', m > 0 ? C.tealDark : C.rust, 2.5, 3));
    indiv[q].forEach((v, j) => o.push(cross(x + (j ? 52 : -52), sy(v), C.ink, 7, 3)));
    const lab = fx(m, 4);
    o.push(tc(x, m > 0 ? sy(m) - 12 : sy(m) + 26, lab.replace('-', '−'), { size: 17, weight: 700, fill: m > 0 ? C.tealDark : C.rust }));
  });
  o.push(cross(x0 + 30, 172, C.ink, 7, 3)); o.push(t(x0 + 46, 178, 'individual values', { size: 15 }));
  o.push(rect(x0 + 20, 190, 20, 16, C.teal, C.tealDark, 2)); o.push(t(x0 + 46, 204, 'mean seasonal variation', { size: 15 }));
  const n = note(60, 600, 780, [
    'Mean seasonal variations: 5.625 − 21.75 − 9.9375 + 25.8125 = −0.25, close to zero.',
    ['Q4 is typically about $25 800 above the trend; Q2 about $21 800 below it.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 600 + n.height + 36, 'Seasonal variation: two values per quarter, then the mean', o.join('\n'));
}

export const figures = [
  { name: '01-seasonal-components', after: '## Worked example 1: quarterly data', svg: chart(),
    alt: 'A bar chart of mean seasonal variation by quarter for garden furniture sales, with the two individual values for each quarter shown as crosses. Q1: 5.875 and 5.375, mean 5.625. Q2: minus 21.625 and minus 21.875, mean minus 21.75. Q3: minus 9.75 and minus 10.125, mean minus 9.9375. Q4: 25.0 and 26.625, mean 25.8125. The four means add to minus 0.25, close to zero.',
    caption: 'Mean seasonal variation by quarter (in $ thousand): +5.625, −21.75, −9.9375 and +25.8125, summing to −0.25.' },
];
