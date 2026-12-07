// IB AA 5.3: the notes' second mini-example, y = p x^3 + q/x with gradient 1 at x = 1 and 91/4 at x = 2 (p = 2, q = 5).
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, lineXY } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-3';
// solve 3p - q = 1 and 48p - q = 91  ->  45p = 90
const p = (91 - 1) / 45, q = 3 * p - 1;
ck(p, 2); ck(q, 5);
const f = (x) => p * x ** 3 + q / x, df = (x) => 3 * p * x * x - q / (x * x);
ck(df(1), 1); ck(df(2), 91 / 4); ck(12 * p - q / 4, 91 / 4);
const y1 = f(1), y2 = f(2); ck(y1, 7); ck(y2, 18.5);
const g = frame({ ox: 90, oy: 410, sx: 120, sy: 10, xmin: 0, xmax: 3, ymin: 0, ymax: 30, lx: 0.5, ly: 5, gy: 5 });
const { X, Y } = g;
const o = [g.base];
const tan = (a, c, w, x0, x1) => `<line x1="${X(x0).toFixed(1)}" y1="${Y(f(a) + df(a) * (x0 - a)).toFixed(1)}" x2="${X(x1).toFixed(1)}" y2="${Y(f(a) + df(a) * (x1 - a)).toFixed(1)}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`;
o.push(g.clipped(curve(f, 0.3, 2.5, X, Y, C.tealDark, { w: 4.5, step: 0.005 }) + tan(1, C.blue, 0, 0.35, 1.7) + tan(2, C.rust, 0, 1.6, 2.4)));
o.push(dot(X(1), Y(y1), C.mustard, 8), dot(X(2), Y(y2), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(1) + 4, Y(y1) + 36, 'x = 1: gradient 1', { size: 16, weight: 700, fill: C.blue }));
o.push(halo(X(2.1), Y(15), 'x = 2:', { size: 16, weight: 700, fill: C.rust }), halo(X(2.1), Y(12.2), 'gradient 91/4', { size: 16, weight: 700, fill: C.rust }));
o.push(halo(X(0.45) + 22, Y(f(0.45)) - 6, 'y = px³ + q/x', { size: 17, weight: 700, fill: C.tealDark }));
const st = steps(500, 120, 380, 'Two gradient conditions', [
  ['dy/dx = 3px² − qx⁻²', { size: 17 }],
  ['x = 1:  3p − q = 1', { size: 17 }],
  ['x = 2:  12p − q/4 = 91/4,', { size: 17 }],
  ['so 48p − q = 91', { size: 17, indent: 54 }],
  ['Subtract:  45p = 90', { size: 17 }],
  ['p = 2 and q = 5', { size: 19, weight: 700, fill: C.rust }],
  ['Check at x = 2: 24 − 5/4 = 91/4', { size: 17, fill: C.muted }],
], { size: 18 });
o.push(st.svg);
export const figures = [ibfig('01-two-gradients', '## The rule',
  S(480, 'Finding p and q from two gradients', o.join('\n')),
  'Graph of y = 2x³ + 5/x with tangents at x = 1 (gradient 1) and x = 2 (gradient 91/4), beside the working that gives 3p − q = 1 and 48p − q = 91, so p = 2 and q = 5.',
  'y = px³ + q/x with gradient 1 at x = 1 and 91/4 at x = 2: subtracting 3p − q = 1 from 48p − q = 91 gives 45p = 90, so p = 2 and q = 5.')];
