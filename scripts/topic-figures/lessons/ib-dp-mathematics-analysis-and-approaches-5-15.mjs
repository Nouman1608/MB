// IB AA 5.15: family of curves F(x) + C for f'(x) = 1/(1 + x^2); the one through (1, pi) has C = 3 pi/4 (notes' boundary-condition mini-example).
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame } from './_ib-aa-helpers.mjs';
import { dfd } from './_ib-aa-c5b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-15';
const PI = Math.PI, F = (x) => Math.atan(x), Cc = 3 * PI / 4;
for (const x of [-2, -0.5, 1, 3]) near(dfd(F, x), 1 / (1 + x * x), 1e-6);
near(F(1) + Cc, PI, 1e-12); near(PI - F(1), 3 * PI / 4, 1e-12); near(F(1), PI / 4, 1e-12);
const g = frame({ ox: 230, oy: 389, sx: 60, sy: 60, xmin: -3, xmax: 3, ymin: -2, ymax: 4.4, lx: 1, ly: 100, gy: PI / 2 });
const { X, Y } = g;
const o = [g.base];
o.push(g.clipped(curve(F, -3, 3, X, Y, C.muted, { w: 3.5, dashed: '8 6' }) + curve((x) => F(x) + Cc, -3, 3, X, Y, C.rust, { w: 4.5 })));
o.push(dot(X(1), Y(PI), C.mustard, 8));
o.push(g.labels);
for (const [v, s] of [[-PI / 2, '−π/2'], [PI / 2, 'π/2'], [PI, 'π']]) o.push(t(X(-3) - 10, Y(v) + 5, s, { size: 15, anchor: 'end' }));
o.push(halo(X(1) + 6, Y(PI) + 34, '(1, π)', { size: 18, weight: 700 }));
o.push(halo(X(-2.7), Y(0.65), 'y = arctan x + 3π/4', { size: 15, weight: 700, fill: C.rust }));
o.push(halo(X(0.25), Y(-0.9), 'y = arctan x', { size: 15, weight: 700, fill: C.muted }));
o.push(steps(500, 130, 380, 'f′(x) = 1/(1 + x²), f(1) = π', [
  ['Integrating: f(x) = arctan x + C', { size: 17 }],
  ['Every C gives a vertical shift of the', { size: 17 }],
  ['same curve (a family of curves).', { size: 17 }],
  ['f(1) = π: π/4 + C = π', { size: 17 }],
  ['C = 3π/4', { size: 18, weight: 700 }],
  ['f(x) = arctan x + 3π/4', { size: 19, weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [ibfig('01-arctan-family', '## A family of curves',
  S(550, 'Fixing the constant: f′(x) = 1/(1 + x²) and f(1) = π', o.join('\n')),
  'Graphs of y = arctan x (dashed) and y = arctan x + 3π/4, which is the same curve shifted up by 3π/4 so that it passes through (1, π). A panel shows π/4 + C = π giving C = 3π/4.',
  'The antiderivatives of 1/(1 + x²) are arctan x + C; the one through (1, π) has C = 3π/4, so f(x) = arctan x + 3π/4.')];
