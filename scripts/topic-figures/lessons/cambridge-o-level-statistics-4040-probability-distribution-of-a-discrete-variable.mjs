// Figures for Cambridge O Level Statistics (4040), Probability distribution of a discrete variable (7.1).
// Data are the lesson's Worked example 1: X is the larger score when two fair dice are rolled.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { lin, tc, frame, xTicks, yTicks } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-probability-distribution-of-a-discrete-variable';
const W = 900;
const counts = [0, 0, 0, 0, 0, 0];
for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) counts[Math.max(a, b) - 1]++;
if (counts.join() !== '1,3,5,7,9,11') throw new Error('counts');

function lineGraph() {
  const o = [];
  const x0 = 120, y0 = 470, pw = 640, ph = 300;
  const sx = lin(0.4, 6.6, x0, x0 + pw), sy = lin(0, 12, y0, y0 - ph);
  o.push(yTicks(sy, [0, 2, 4, 6, 8, 10, 12], x0, { gridTo: x0 + pw, label: (v) => v + '/36' }));
  o.push(frame(x0, y0, pw, ph));
  o.push(xTicks(sx, [1, 2, 3, 4, 5, 6], y0));
  o.push(tc(x0 + pw / 2, y0 + 62, 'x = larger score on two dice', { size: 17, weight: 700 }));
  o.push(t(x0 - 90, y0 - ph - 22, 'P(X = x)', { size: 17, weight: 700 }));
  counts.forEach((c, i) => {
    const x = i + 1;
    o.push(rect(sx(x) - 16, sy(c), 32, y0 - sy(c), C.teal, C.tealDark, 2.5, 3));
    o.push(tc(sx(x), sy(c) - 12, c + '/36', { size: 18, weight: 700, fill: C.tealDark }));
  });
  const n = note(120, 580, 640, [
    '1 + 3 + 5 + 7 + 9 + 11 = 36, so the probabilities total 1.',
    ['For X = k there are 2k − 1 cells in the 6 × 6 grid. The most likely value is 6.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 580 + n.height + 36, 'Distribution of the larger of two dice', o.join('\n'));
}

export const figures = [
  { name: '01-larger-of-two-dice', after: '## Forming a distribution from a sample space diagram', svg: lineGraph(),
    alt: 'A vertical line graph of the distribution of X, the larger score when two fair dice are rolled. P(X = 1) is 1/36, P(X = 2) is 3/36, P(X = 3) is 5/36, P(X = 4) is 7/36, P(X = 5) is 9/36 and P(X = 6) is 11/36, so the most likely value is 6.',
    caption: 'The larger of two dice: probabilities 1, 3, 5, 7, 9 and 11 out of 36, adding to 1; the most likely value is 6.' },
];
