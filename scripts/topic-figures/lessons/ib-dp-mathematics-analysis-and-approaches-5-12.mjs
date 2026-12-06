// IB AA 5.12: first principles for f(x) = x^3 - x at a = 2: the secant gradient 11 + 6h + h^2 tends to 11.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, lineXY } from './_ib-aa-helpers.mjs';
import { dfd } from './_ib-aa-c5b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-12';
const f = (x) => x ** 3 - x, a = 2;
ck(f(a), 6);
for (const h of [1, 0.5, 0.1, 0.8, 0.001]) near((f(a + h) - f(a)) / h, 11 + 6 * h + h * h, 1e-9, 'quotient = 11 + 6h + h^2');
near(dfd(f, a), 11, 1e-5);
const h0 = 0.8, Q = [a + h0, f(a + h0)], P = [a, f(a)];
const ms = (Q[1] - P[1]) / h0; near(ms, 11 + 6 * h0 + h0 * h0, 1e-9);
const g = frame({ ox: 90, oy: 455, sx: 90, sy: 11, xmin: 0, xmax: 4, ymin: 0, ymax: 30, lx: 1, ly: 10 });
const { X, Y } = g;
const o = [g.base];
o.push(g.clipped(curve(f, 0, 4, X, Y, C.tealDark, { w: 4.5 }) + lineXY(g, 11, f(a) - 11 * a, C.rust, 3.5) + lineXY(g, ms, P[1] - ms * a, C.blue, 3, 1.3, 3.2)));
// run h and rise
o.push(dash(X(a), Y(P[1]), X(Q[0]), Y(P[1]), C.muted, 2), dash(X(Q[0]), Y(P[1]), X(Q[0]), Y(Q[1]), C.muted, 2));
o.push(dot(X(P[0]), Y(P[1]), C.mustard, 7), dot(X(Q[0]), Y(Q[1]), C.mustard, 7));
o.push(g.labels);
o.push(halo(X(a + h0 / 2), Y(P[1]) + 22, 'h', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
o.push(halo(X(Q[0]) + 8, Y(8), 'f(2 + h) − f(2)', { size: 15, fill: C.muted }));
o.push(halo(X(a) - 10, Y(P[1]) + 6, 'P(2, 6)', { size: 16, weight: 700, anchor: 'end' }));
o.push(halo(X(Q[0]) - 12, Y(Q[1]) - 6, 'Q', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(2.28), Y(13), 'secant PQ', { size: 15, weight: 700, anchor: 'end', fill: C.blue }));
o.push(halo(X(2.95), Y(14), 'tangent at P', { size: 15, weight: 700, fill: C.rust }), halo(X(2.95), Y(11.5), 'gradient 11', { size: 15, weight: 700, fill: C.rust }));
o.push(halo(X(0.25), Y(26), 'f(x) = x³ − x', { size: 17, weight: 700, fill: C.tealDark }));
o.push(steps(500, 130, 380, 'f′(2) from first principles', [
  ['[f(2 + h) − f(2)]/h', { size: 17 }],
  ['simplifies to 11 + 6h + h²', { size: 17, weight: 700 }],
  ['As h → 0, Q slides down the curve', { size: 17 }],
  ['to P and the secant becomes', { size: 17 }],
  ['the tangent:', { size: 17 }],
  ['f′(2) = 11', { size: 20, weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [ibfig('01-first-principles', '## The derivative from first principles',
  S(500, 'First principles: f(x) = x³ − x at x = 2', o.join('\n')),
  'Graph of f(x) = x³ − x with the point P(2, 6), a second point Q at horizontal distance h, the secant PQ and the tangent at P. The gradient of the secant is 11 + 6h + h², which tends to 11 as h tends to 0, so f′(2) = 11.',
  'For f(x) = x³ − x at x = 2 the quotient is 11 + 6h + h²; as h → 0 the secant becomes the tangent and f′(2) = 11.')];
