// IB AA 4.14 variance of continuous variables: notes' mini-example f(x) = kx(3 - x) on [0, 3], k = 2/9.
import { C, S, ibfig, t, halo, dot, steps, ck, near, frame, curve, area, dash, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-14';
const simpson = (g, a, b, n = 2000) => { const h = (b - a) / n; let s = g(a) + g(b); for (let i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const base = (x) => x * (3 - x);
const k = 1 / simpson(base, 0, 3); near(k, 2 / 9, 1e-9);
near(27 / 2 - 9, 4.5, 1e-12); // k * 9/2 = 1
const f = (x) => k * base(x);
near(simpson(f, 0, 3), 1, 1e-9);
const mean = simpson((x) => x * f(x), 0, 3); near(mean, 1.5, 1e-9);
const ex2 = simpson((x) => x * x * f(x), 0, 3); near(ex2, 27 / 10, 1e-9);
near(243 / 4 - 243 / 5, 243 / 20, 1e-12); near((2 / 9) * (243 / 20), 27 / 10, 1e-12);
const v = ex2 - mean * mean; near(v, 9 / 20, 1e-9);
near(simpson(f, 0, 1.5), 0.5, 1e-9); // median 1.5
near(f(1.5), 0.5, 1e-12); // peak at 1.5 (mode)
for (const x of [1.3, 1.4, 1.6, 1.7]) if (!(f(x) < f(1.5))) throw new Error('mode');
const g = frame({ ox: 80, oy: 422, sx: 120, sy: 450, xmin: 0, xmax: 3.4, ymin: 0, ymax: 0.65, lx: 0.5, ly: 0.1, xl: 'x', yl: 'f(x)' });
const { X, Y } = g;
let o = g.base;
o += area(f, 0, 3, g, C.tealLight || C.tealDark, { step: 0.02, edge: 'none' });
o += curve(f, 0, 3, X, Y, C.tealDark, { w: 4.5 });
o += dash(X(1.5), Y(0), X(1.5), Y(f(1.5)), C.ink, 2.5) + dot(X(1.5), Y(f(1.5)), C.mustard, 8);
o += g.labels;
o += halo(X(1.5), Y(0.5) - 16, 'mean = median = mode = 1.5', { size: 17, weight: 700, anchor: 'middle' });
o += t(X(0.75), Y(0.12), 'area = 1', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
o += steps(520, 125, 360, 'f(x) = kx(3 − x), 0 ≤ x ≤ 3', [
  ['k(27/2 − 9) = 9k/2 = 1, so k = 2/9', { size: 16 }],
  ['Symmetric about x = 1.5:', { size: 16 }], ['mean = median = mode = 1.5', { size: 16, weight: 700 }],
  ['E(X²) = (2/9)(243/4 − 243/5) = 27/10', { size: 16 }],
  ['Var(X) = 27/10 − 9/4', { size: 16 }], ['Var(X) = 9/20', { size: 18, weight: 700, fill: C.rust }],
], { size: 18 }).svg;
export const figures = [ibfig('01-continuous-variance', '## Continuous random variables',
  S(485, 'A pdf, its mean and its variance', o),
  'Graph of the probability density function f(x) = (2/9)x(3 − x) for 0 ≤ x ≤ 3, an arch with total shaded area 1 and peak 0.5 at x = 1.5. The curve is symmetric, so the mean, median and mode are all 1.5. E(X squared) = 27/10 gives a variance of 9/20.',
  'f(x) = kx(3 − x) on [0, 3]: k = 2/9, mean = median = mode = 1.5, E(X²) = 27/10 and Var(X) = 9/20.')];
