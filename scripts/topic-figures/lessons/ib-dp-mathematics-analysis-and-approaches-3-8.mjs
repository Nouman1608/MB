// IB AA 3.8: the notes' self-test question 6, 2 sin^2 x + sin x - 1 = 0 for 0 <= x <= 2 pi.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame } from './_ib-aa-helpers.mjs';
import { xlabs, ylabs, piStr } from './_ib-aa-trig.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-8';
const q = (s) => 2 * s * s + s - 1;
near(q(0.5), 0, 1e-12); near(q(-1), 0, 1e-12);
const roots = [Math.PI / 6, 5 * Math.PI / 6, 3 * Math.PI / 2];
near(Math.sin(roots[0]), 0.5, 1e-12); near(Math.sin(roots[1]), 0.5, 1e-12); near(Math.sin(roots[2]), -1, 1e-12);
// solutions from the two factors: sin x = 1/2 gives asin(1/2) and pi - asin(1/2); sin x = -1 gives -pi/2 + 2 pi
near(Math.asin(0.5), roots[0], 1e-12); near(Math.PI - Math.asin(0.5), roots[1], 1e-12); near(Math.asin(-1) + 2 * Math.PI, roots[2], 1e-12);
const sx = 115, g = frame({ ox: 94, oy: 270, sx, sy: 100, xmin: -0.3, xmax: 6.6, ymin: -1.4, ymax: 1.4, lx: 100, ly: 100, gx: Math.PI / 6, gy: 0.5, skipX: [0], skipY: [0] });
const { X, Y } = g;
const o = [g.base];
o.push(g.clipped(dash(X(0), Y(0.5), X(2 * Math.PI), Y(0.5), C.blue, 2.5) + dash(X(0), Y(-1), X(2 * Math.PI), Y(-1), C.tealDark, 2.5) + curve(Math.sin, 0, 2 * Math.PI, X, Y, C.rust, { w: 4.5, step: 0.01 })));
for (const r of roots) { o.push(dot(X(r), Y(Math.sin(r)), C.mustard, 8)); o.push(dash(X(r), Y(Math.sin(r)), X(r), Y(-1.4), C.ink, 1.5)); }
o.push(g.labels);
o.push(xlabs(g, [[0, '0'], [Math.PI / 6, piStr(1, 6)], [Math.PI / 2, piStr(1, 2)], [5 * Math.PI / 6, piStr(5, 6)], [Math.PI, piStr(1)], [3 * Math.PI / 2, piStr(3, 2)], [2 * Math.PI, piStr(2)]]));
o.push(ylabs(g, [[1, '1'], [0.5, '1/2'], [0, '0'], [-1, '−1']]));
o.push(halo(X(6.55), Y(0.5) - 8, 'y = 1/2', { size: 16, weight: 700, fill: C.blue, anchor: 'end' }));
o.push(halo(X(6.55), Y(-1) - 8, 'y = −1', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(halo(X(3.3), Y(0.85), 'y = sin x', { size: 17, weight: 700, fill: C.rust }));
o.push(steps(94, 470, 760, '2sin²x + sin x − 1 = 0 for 0 ≤ x ≤ 2π', [
  ['(2 sin x − 1)(sin x + 1) = 0, so sin x = 1/2 or sin x = −1', { size: 18 }],
  ['sin x = 1/2: x = π/6 and 5π/6', { size: 18, weight: 700, fill: C.tealDark }],
  ['sin x = −1: x = 3π/2', { size: 18, weight: 700, fill: C.tealDark }],
], { size: 18 }).svg);
export const figures = [ibfig('01-quadratic-in-sin', '## The analytic method in four steps',
  S(650, 'A quadratic in sin x', o.join('\n')),
  'Graph of y equals sine x from 0 to 2 pi with horizontal lines y equals 1 over 2 and y equals minus 1. The curve meets y equals 1 over 2 at x equals pi over 6 and 5 pi over 6, and touches y equals minus 1 at 3 pi over 2, giving the three solutions of 2 sine squared x plus sine x minus 1 equals 0.',
  '2sin²x + sin x − 1 = 0 factorises as (2 sin x − 1)(sin x + 1) = 0, giving x = π/6, 5π/6 and 3π/2.')];
