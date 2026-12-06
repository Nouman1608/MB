// IB AA 2.6 quadratics: the notes' model P = -3x^2 + 36x - 60 = -3(x - 2)(x - 10).
import { C, S, ibfig, t, dash, dot, halo, steps, ck, near, frame, curve } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-6';
const P = (x) => -3 * x * x + 36 * x - 60, Pf = (x) => -3 * (x - 2) * (x - 10);
for (const x of [0, 1, 2, 4, 6, 10, 11]) ck(P(x), Pf(x));
ck(P(2), 0); ck(P(10), 0); ck((2 + 10) / 2, 6); ck(-36 / (2 * -3), 6); ck(P(6), 48); ck(P(0), -60);
const g = frame({ ox: 134, oy: 293, sx: 32, sy: 2.8, xmin: -2, xmax: 12.5, ymin: -80, ymax: 60, lx: 2, ly: 20, gx: 1, gy: 10 });
const { X, Y } = g;
const o = [g.base];
o.push(dash(X(6), Y(48), X(6), Y(0), C.muted, 2.5), dash(X(6), Y(48), X(0), Y(48), C.muted, 2.5));
o.push(g.clipped(curve(P, -2, 12.5, X, Y, C.tealDark, { w: 4.5 })));
o.push(dot(X(2), Y(0), C.mustard, 8), dot(X(10), Y(0), C.mustard, 8), dot(X(6), Y(48), C.mustard, 8), dot(X(0), Y(-60), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(6) + 14, Y(48) - 12, 'maximum (6, 48)', { size: 17, weight: 700 }));
o.push(halo(X(2) - 10, Y(0) - 14, '(2, 0)', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(10) + 8, Y(0) - 14, '(10, 0)', { size: 17, weight: 700 }));
o.push(halo(X(0) + 14, Y(-60) + 22, '(0, −60)', { size: 17, weight: 700 }));
o.push(halo(X(6) + 8, Y(-20), 'x = 6', { size: 16, weight: 700, fill: C.muted }));
o.push(dash(X(6), Y(0), X(6), Y(-80), C.muted, 2.5));
o.push(steps(570, 125, 310, 'P = −3x² + 36x − 60', [
  ['= −3(x − 2)(x − 10)', { size: 16 }],
  ['Zeros at x = 2 and x = 10', { size: 16 }],
  ['Axis x = (2 + 10)/2 = 6', { size: 16 }],
  ['Maximum P(6) = 48', { size: 17, weight: 700, fill: C.tealDark }],
], { size: 17 }).svg);
export const figures = [ibfig('01-profit-model', '## Quadratic models',
  S(580, 'A quadratic model: maximum profit', o.join('\n')),
  'Graph of the profit model P = −3x² + 36x − 60. It crosses the x-axis at x = 2 and x = 10, has its axis of symmetry at x = 6, a maximum of 48 at (6, 48) and a y-intercept at (0, −60).',
  'P = −3(x − 2)(x − 10): zeros at 2 and 10 give the axis x = 6, so the maximum profit is P(6) = 48.')];
