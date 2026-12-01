// Figure for Cambridge A Level Mathematics 9709, 6.3 Continuous random variables: f(x) = (1/2)(2 - x) on [0, 2] (the notes' mini-examples).
import { svg, panel, t, C } from '../style.mjs';
import { dash, dot } from '../shapes.mjs';
import { W, frame, axesAt, curve, area, near, xtick, ytick } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-continuous-random-variables';

const integrate = (f, a, b, n = 20000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };

function density() {
  const f = (x) => 0.5 * (2 - x);
  near(integrate(f, 0, 2), 1, 1e-9);                         // k = 1/2 makes the total area 1
  near(integrate(f, 0, 1), 3 / 4, 1e-9);                     // P(X < 1) = 3/4
  const mean = integrate((x) => x * f(x), 0, 2); near(mean, 2 / 3, 1e-9);
  const ex2 = integrate((x) => x * x * f(x), 0, 2); near(ex2, 2 / 3, 1e-9); near(ex2 - mean * mean, 2 / 9, 1e-9);
  const m = 2 - Math.SQRT2; near(integrate(f, 0, m), 0.5, 1e-9); near(Math.round(m * 1000) / 1000, 0.586);
  near(integrate(f, 1.5, 2), 1 / 16, 1e-9);
  const g = frame(90, 410, 520, 280, 0, 2.4, 0, 1.32);
  const o = [];
  o.push(area(g, f, () => 0, 0, 1, C.teal, { opacity: 0.8 }));
  o.push(axesAt(g, { xl: 'x', yl: 'f(x)', xlOff: [0, 36] }));
  o.push(curve(g, f, 0, 2, { stroke: C.blue, w: 5 }));
  o.push(dash(g.X(1), g.Y(0), g.X(1), g.Y(f(1)), C.ink, 2));
  o.push(dash(g.X(m), g.Y(0), g.X(m), g.Y(1.08), C.rust, 2.5));
  o.push(dash(g.X(mean), g.Y(0), g.X(mean), g.Y(1.08), C.olive, 2.5));
  o.push(xtick(g, 1, '1'), xtick(g, 2, '2'), ytick(g, 1, '1'));
  o.push(t(g.X(m) - 6, g.Y(1.12), 'median ≈ 0.586', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(g.X(mean) + 6, g.Y(1.12), 'mean = 2/3', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(g.X(0.04), g.Y(0.24), 'P(X < 1) = 3/4'.replace('<', '&lt;'), { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(g.X(2.35), g.Y(0.52), 'f(x) = ½(2 − x)', { size: 18, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(panel(60, 466, 780, 214));
  const L = (y, s, o2 = {}) => t(80, y, s, { size: 17, ...o2 });
  o.push(L(500, 'f(x) = k(2 − x) for 0 ≤ x ≤ 2', { weight: 700 }));
  o.push(L(530, 'Area = k[2x − x²/2] from 0 to 2 = 2k = 1, so k = 1/2.   P(X < 1) = 3/4.'.replace('<', '&lt;')));
  o.push(L(560, 'E(X) = 2/3,  E(X²) = 2/3,  Var(X) = 2/3 − 4/9 = 2/9.'));
  o.push(L(590, 'Median: m² − 4m + 2 = 0, so m = 2 ± √2; only 2 − √2 ≈ 0.586 lies in the interval.'));
  o.push(L(620, 'f decreases across the interval, so mean > median: 2/3 > 0.586.', { fill: C.tealDark, weight: 700 }));
  o.push(L(656, 'P(X > 1.5) = 1/16, while P(X > 3) = 0 because 3 is outside the interval.', { size: 15, fill: C.muted }));
  return svg(W, 700, 'A density function: probability, mean and median', o.join('\n'));
}

export const figures = [
  { name: '01-density-mean-median', after: '## Worked example 1: a finite interval', svg: density(),
    alt: 'Graph of the density function f of x equals one half of (2 minus x) on 0 to 2, a straight line falling from 1 to 0. The area from 0 to 1 is shaded and equals three quarters. Dashed lines mark the median, about 0.586, and the mean, two thirds. Working below finds k equal to one half, variance 2 over 9, and the median 2 minus root 2.',
    caption: 'For f(x) = ½(2 − x) on 0 ≤ x ≤ 2: P(X < 1) = 3/4, mean 2/3, median 2 − √2 ≈ 0.586 (mean > median for a decreasing f).' },
];
