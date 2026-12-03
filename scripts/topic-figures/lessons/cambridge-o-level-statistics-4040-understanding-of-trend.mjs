// Figures for Cambridge O Level Statistics (4040), Understanding of trend (10.1).
// Data are the lesson's Worked example 2: quarterly sales ($ thousand) over three years, 4-point centred moving averages.
import { C, svg, t } from '../style.mjs';
import { line, dot, note } from '../shapes.mjs';
import { lin, tc, frame, yTicks, poly, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-understanding-of-trend';
const W = 900;
const sales = [42, 58, 66, 50, 46, 62, 71, 53, 50, 67, 75, 58];
const tot = [];
for (let i = 0; i + 4 <= sales.length; i++) tot.push(sales.slice(i, i + 4).reduce((a, b) => a + b, 0));
if (tot.join() !== '216,220,224,229,232,236,241,245,250') throw new Error('totals');
const cma = [];
for (let i = 0; i + 1 < tot.length; i++) cma.push((tot[i] + tot[i + 1]) / 8);
if (cma.join() !== '54.5,55.5,56.625,57.625,58.5,59.625,60.75,61.875') throw new Error('centred');
const rate = (cma[cma.length - 1] - cma[0]) / 7;
if (fx(rate * 1000, 0) !== '1054') throw new Error('rate');

function chart() {
  const o = [];
  const x0 = 110, y0 = 500, pw = 700, ph = 330;
  const sx = lin(1, 12, x0 + 40, x0 + pw - 20), sy = lin(35, 80, y0, y0 - ph);
  o.push(yTicks(sy, [40, 50, 60, 70, 80], x0, { gridTo: x0 + pw }));
  o.push(frame(x0, y0, pw, ph));
  o.push(t(x0 - 70, y0 - ph - 22, 'Sales ($ thousand)', { size: 17, weight: 700 }));
  const lab = ['Q1', 'Q2', 'Q3', 'Q4'];
  sales.forEach((_, i) => {
    o.push(line(sx(i + 1), y0, sx(i + 1), y0 + 7, C.ink, 2));
    o.push(tc(sx(i + 1), y0 + 28, lab[i % 4], { size: 15, fill: C.muted }));
  });
  [0, 1, 2].forEach((y) => o.push(tc(sx(y * 4 + 2.5), y0 + 56, 'Year ' + (y + 1), { size: 16, weight: 700 })));
  o.push(poly(sales.map((v, i) => [sx(i + 1), sy(v)]), C.blue, 3));
  sales.forEach((v, i) => o.push(dot(sx(i + 1), sy(v), C.blue, 6)));
  // centred moving averages at periods 3..10
  o.push(poly(cma.map((v, k) => [sx(k + 3), sy(v)]), C.rust, 4));
  cma.forEach((v, k) => o.push(`<polygon points="${sx(k + 3)},${sy(v) - 10} ${sx(k + 3) + 10},${sy(v)} ${sx(k + 3)},${sy(v) + 10} ${sx(k + 3) - 10},${sy(v)}" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`));
  o.push(t(sx(3) - 6, sy(54.5) + 38, '54.5', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(sx(10) + 10, sy(61.875) + 30, '61.875', { size: 15, weight: 700, fill: C.rust }));
  // key
  o.push(line(x0 + 330, 440, x0 + 370, 440, C.blue, 3)); o.push(dot(x0 + 350, 440, C.blue, 6)); o.push(t(x0 + 382, 446, 'actual quarterly sales', { size: 15, weight: 700, fill: C.blue }));
  o.push(line(x0 + 330, 470, x0 + 370, 470, C.rust, 4)); o.push(t(x0 + 382, 476, 'centred moving averages', { size: 15, weight: 700, fill: C.rust }));
  const n = note(110, 610, 700, [
    'Twelve quarters give 8 centred values: two quarters are lost at each end.',
    ['The trend rises 7.375 over 7 quarters: about $1050 per quarter.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 610 + n.height + 36, 'Moving averages smooth out the seasonal pattern', o.join('\n'));
}

export const figures = [
  { name: '01-centred-moving-averages', after: '## Worked example 2: an even order (with centring)', svg: chart(),
    alt: 'A line graph of quarterly sales over three years, rising and falling each year with a peak in the third quarter: 42, 58, 66, 50 in Year 1, 46, 62, 71, 53 in Year 2 and 50, 67, 75, 58 in Year 3. Eight centred four-point moving averages, from 54.5 at Year 1 Q3 to 61.875 at Year 3 Q2, form a smooth rising line, the trend.',
    caption: 'Centred 4-point moving averages (54.5 to 61.875) remove the seasonal pattern and show a steady upward trend of about $1050 per quarter.' },
];
