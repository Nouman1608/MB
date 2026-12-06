// IB AA 3.7: the notes' worked example g(x) = 4 sin((pi/6)(x - 2)) + 10.
import { C, S, ibfig, t, line, dash, dot, halo, ck, near, curve, frame } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-7';
const g0 = (x) => 4 * Math.sin((Math.PI / 6) * (x - 2)) + 10;
const g1 = (x) => 4 * Math.sin(Math.PI * x / 6 - Math.PI / 3) + 10; // the printed unfactorised form
for (const x of [0, 1.7, 5, 9.3, 11]) near(g0(x), g1(x), 1e-12);
const amp = 4, period = 2 * Math.PI / (Math.PI / 6), shift = 2;
ck(period, 12); ck(g0(5), 14); ck(g0(11), 6); ck(g0(2), 10); ck(g0(2 + period), 10);
let mx = -1e9, mn = 1e9; for (let x = 0; x <= 14; x += 0.001) { mx = Math.max(mx, g0(x)); mn = Math.min(mn, g0(x)); }
near(mx, 14, 1e-5); near(mn, 6, 1e-5);
const g = frame({ ox: 90, oy: 558, sx: 50, sy: 28, xmin: 0, xmax: 14.4, ymin: 4, ymax: 16, lx: 1, ly: 2, gx: 1, gy: 2, skipY: [], size: 15 });
const { X, Y } = g;
const o = [g.base];
o.push(g.clipped(
  dash(X(0), Y(10), X(14.4), Y(10), C.muted, 2) + dash(X(0), Y(14), X(14.4), Y(14), C.muted, 2) + dash(X(0), Y(6), X(14.4), Y(6), C.muted, 2) +
  curve(g0, 0, 14.4, X, Y, C.rust, { w: 4.5 })));
for (const x of [2, 5, 8, 11, 14]) o.push(dot(X(x), Y(g0(x)), C.mustard, 7));
// period arrow below the curve between x = 2 and x = 14
o.push(dash(X(2), Y(10), X(2), Y(5), C.tealDark, 2), dash(X(14), Y(10), X(14), Y(5), C.tealDark, 2));
o.push(`<line x1="${X(2)}" y1="${Y(5)}" x2="${X(14)}" y2="${Y(5)}" stroke="${C.tealDark}" stroke-width="2.5" marker-start="url(#ahT)" marker-end="url(#ahT)"/>`);
o.push(halo(X(8), Y(5) - 10, 'period 12', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
o.push(halo(X(8.3), Y(10) - 8, 'principal axis y = 10', { size: 16, weight: 700, fill: C.muted }));
o.push(g.labels);
o.push(t(450, 515, 'g(x) = 4 sin((π/6)(x − 2)) + 10: amplitude 4, period 12, translation 2 to the right, 6 ≤ g(x) ≤ 14', { size: 16, anchor: 'middle', weight: 700 }));
export const figures = [ibfig('01-sine-model', '## The general form f(x) = a sin(b(x + c)) + d',
  S(540, 'Reading g(x) = 4 sin((π/6)(x − 2)) + 10', o.join('\n')),
  'Graph of g of x equals 4 sine of pi over 6 times x minus 2, plus 10 for x from 0 to 14. The curve oscillates about the principal axis y equals 10 between a minimum of 6 and a maximum of 14, rises through the axis at x equals 2, and has period 12.',
  'g(x) = 4 sin((π/6)(x − 2)) + 10: amplitude 4, period 12, translated 2 to the right, with range 6 ≤ g(x) ≤ 14.')];
