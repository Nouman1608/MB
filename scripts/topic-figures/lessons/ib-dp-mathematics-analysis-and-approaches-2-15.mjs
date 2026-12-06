// IB AA 2.15: x^3 + x^2 >= 6x  <=>  h(x) = x(x + 3)(x - 2) >= 0 (notes' two-line worked reminder).
import { C, S, ibfig, t, dot, halo, steps, ck, near, ok, curve, frame, line } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-15';
const h = (x) => x ** 3 + x ** 2 - 6 * x;
for (const x of [-3, 0, 2]) ck(h(x), 0);
for (const x of [-4, -1.5, 1, 3]) near(h(x), x * (x + 3) * (x - 2), 1e-9);
// signs across the roots -3, 0, 2:  -, +, -, +
ok(h(-4) < 0 && h(-1.5) > 0 && h(1) < 0 && h(3) > 0);
const sol = (x) => (x >= -3 - 1e-12 && x <= 1e-12) || x >= 2 - 1e-12;
for (let x = -5; x <= 5; x += 0.01) ok(sol(x) === (h(x) >= -1e-9), 'solution set ' + x);
const gp = frame({ ox: 270, oy: 360, sx: 50, sy: 15, xmin: -4, xmax: 3.5, ymin: -12, ymax: 16, lx: 1, ly: 4 });
const { X, Y } = gp;
const o = [gp.base];
const seg = (a, b) => `<line x1="${X(a)}" y1="${Y(0)}" x2="${X(b)}" y2="${Y(0)}" stroke="${C.mustard}" stroke-width="9" stroke-linecap="butt"/>`;
o.push(gp.clipped(curve(h, -4, 3.5, X, Y, C.tealDark, { w: 4.5, step: 0.01 }) + seg(-3, 0) + seg(2, 3.5)));
for (const r of [-3, 0, 2]) o.push(dot(X(r), Y(0), C.mustard, 8));
o.push(gp.labels);
o.push(halo(X(-1.5), Y(-1.9), '+', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo(X(1), Y(-1.9), '−', { size: 28, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(halo(X(-3.6), Y(-1.9), '−', { size: 28, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(halo(X(2.8), Y(-1.9), '+', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo(X(0.3), Y(14), 'y = x³ + x² − 6x', { size: 17, weight: 700, fill: C.tealDark }));
o.push(steps(500, 130, 370, 'Solve x³ + x² ≥ 6x', [
  ['x(x² + x − 6) ≥ 0', { size: 17 }],
  ['x(x + 3)(x − 2) ≥ 0', { size: 17 }],
  ['Signs −, +, −, + across −3, 0, 2', { size: 17 }],
  ['−3 ≤ x ≤ 0 or x ≥ 2', { size: 19, weight: 700, fill: C.olive }],
  ['Signs are marked under the axis.', { size: 16, fill: C.muted }],
  ['Gold: curve on or above the axis.', { size: 16, fill: C.muted }],
], { size: 18 }).svg);
export const figures = [ibfig('01-cubic-inequality', '## The idea in one picture',
  S(600, 'Solving a cubic inequality from its graph', o.join('\n')),
  'Graph of y = x³ + x² − 6x with zeros at −3, 0 and 2. The curve is on or above the x-axis between −3 and 0 and to the right of 2, marked in gold, so x³ + x² ≥ 6x holds for −3 ≤ x ≤ 0 or x ≥ 2. Signs of the cubic are negative, positive, negative, positive across the zeros.',
  'x³ + x² ≥ 6x: the curve y = x(x + 3)(x − 2) is on or above the axis for −3 ≤ x ≤ 0 or x ≥ 2.')];
