// Figures for Cambridge O Level Statistics (4040), Expectation (7.2).
// Data are the lesson's Worked example 1: P(X = x) = 0.1, 0.3, 0.4, 0.2 for x = 0, 1, 2, 3.
import { C, svg, t } from '../style.mjs';
import { dash, line, rect, note } from '../shapes.mjs';
import { lin, tc, frame, xTicks, yTicks, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-expectation';
const W = 900;
const xs = [0, 1, 2, 3];
const ps = [0.1, 0.3, 0.4, 0.2];
if (Math.abs(ps.reduce((a, b) => a + b, 0) - 1) > 1e-9) throw new Error('sum p');
const E = xs.reduce((a, x, i) => a + x * ps[i], 0);
if (Math.abs(E - 1.7) > 1e-9) throw new Error('E');

function dist() {
  const o = [];
  const x0 = 120, y0 = 470, pw = 640, ph = 300;
  const sx = lin(-0.6, 3.6, x0, x0 + pw), sy = lin(0, 0.5, y0, y0 - ph);
  o.push(yTicks(sy, [0, 0.1, 0.2, 0.3, 0.4, 0.5], x0, { gridTo: x0 + pw, label: (v) => fx(v, 1) }));
  o.push(frame(x0, y0, pw, ph));
  o.push(xTicks(sx, xs, y0));
  o.push(tc(x0 + pw / 2, y0 + 62, 'x', { size: 18, weight: 700 }));
  o.push(t(x0 - 70, y0 - ph - 22, 'P(X = x)', { size: 17, weight: 700 }));
  xs.forEach((x, i) => {
    o.push(rect(sx(x) - 22, sy(ps[i]), 44, y0 - sy(ps[i]), C.teal, C.tealDark, 2.5, 3));
    o.push(tc(sx(x), sy(ps[i]) - 12, fx(ps[i], 1), { size: 18, weight: 700, fill: C.tealDark }));
  });
  // balance point at E(X)
  const bx = sx(E);
  o.push(`<polygon points="${bx},${y0 + 4} ${bx - 14},${y0 + 38} ${bx + 14},${y0 + 38}" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(dash(bx, y0 - ph + 10, bx, y0, C.rust, 3));
  o.push(t(bx - 12, y0 - ph + 30, 'E(X) = 1.7', { size: 19, weight: 700, fill: C.rust, anchor: 'end' }));
  const n = note(120, 580, 640, [
    'E(X) = 0 × 0.1 + 1 × 0.3 + 2 × 0.4 + 3 × 0.2 = 1.7',
    ['E(X) is the long-run mean: the balance point of the distribution.', { fill: C.tealDark }],
    ['It lies between 0 and 3, nearer the likelier values.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 580 + n.height + 36, 'E(X) is the balance point of the distribution', o.join('\n'));
}

export const figures = [
  { name: '01-balance-point', after: '## Worked example 1: expectation from a table', svg: dist(),
    alt: 'A vertical bar chart of a probability distribution: P(X = 0) is 0.1, P(X = 1) is 0.3, P(X = 2) is 0.4 and P(X = 3) is 0.2. A dashed line and a triangle marker at x = 1.7 show the expectation E(X) = 1.7 as the balance point.',
    caption: 'E(X) = 1.7 is the balance point of the distribution, though X never takes the value 1.7.' },
];
