// Edexcel IGCSE Mathematics A (4MA1) 4.5 D: perpendicular bisector of AB with straight edge and compasses.
import { assert, C, svg, t, line, arc, dash, dot, rightMark, panel, W, fig, f2 } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-construction';

const A = [120, 380], B = [520, 380], r = 270;
assert.ok(r > (B[0] - A[0]) / 2);
const mx = (A[0] + B[0]) / 2, h = Math.sqrt(r * r - 200 * 200);
const X = [mx, A[1] - h], Y = [mx, A[1] + h];
assert.ok(Math.abs(Math.hypot(X[0] - A[0], X[1] - A[1]) - r) < 1e-9 && Math.abs(Math.hypot(X[0] - B[0], X[1] - B[1]) - r) < 1e-9);
const a0 = (Math.atan2(h, 200) * 180) / Math.PI; // angle of X from A
const o = [];
// the rhombus AXBY (equal sides = the compass setting)
for (const [p, q] of [[A, X], [X, B], [B, Y], [Y, A]]) o.push(dash(p[0], p[1], q[0], q[1], '#9aa6a4', 2));
o.push(arc(A[0], A[1], r, -(a0 + 14), a0 + 14, C.tealDark, 3.5));
o.push(arc(B[0], B[1], r, 180 - (a0 + 14), 180 + (a0 + 14), C.rust, 3.5));
o.push(line(A[0], A[1], B[0], B[1], C.ink, 4));
o.push(line(mx, X[1] - 28, mx, Y[1] + 28, C.olive, 4));
o.push(rightMark([mx, A[1]], [-1, 0], [0, -1], 16));
o.push(dot(A[0], A[1], C.mustard, 8), dot(B[0], B[1], C.mustard, 8), dot(X[0], X[1], '#ffffff', 7), dot(Y[0], Y[1], '#ffffff', 7));
o.push(t(A[0] - 14, A[1] + 30, 'A', { size: 22, weight: 700, anchor: 'end' }), t(B[0] + 14, B[1] + 30, 'B', { size: 22, weight: 700 }));
o.push(t(mx + 78, X[1] + 6, 'crossing point', { size: 16, fill: C.muted }), t(mx + 78, Y[1] + 6, 'crossing point', { size: 16, fill: C.muted }));
o.push(panel(600, 150, 280, 420));
o.push(t(620, 186, 'Straight edge and compasses', { size: 17, weight: 700 }));
['1  Open the compasses to more', '    than half of AB.', '2  Arcs above and below from A.', '3  Same setting: arcs from B.', '4  Join the crossing points.'].forEach((s, i) => o.push(t(620, 224 + i * 30, s, { size: 16 })));
o.push(t(620, 400, 'Every point on this line is', { size: 16, fill: C.olive, weight: 700 }), t(620, 424, 'equidistant from A and B.', { size: 16, fill: C.olive, weight: 700 }));
o.push(t(620, 456, 'The four points form a rhombus.', { size: 15, fill: C.muted }));
o.push(`<line x1="620" y1="506" x2="660" y2="506" stroke="${C.tealDark}" stroke-width="4"/>`, t(670, 512, 'arc from A', { size: 16 }), `<line x1="620" y1="540" x2="660" y2="540" stroke="${C.rust}" stroke-width="4"/>`, t(670, 546, 'arc from B', { size: 16 }));
export const figures = [fig('01-perpendicular-bisector', '## 4.5 D: The two straight-edge-and-compasses constructions',
  svg(W, 620, 'Perpendicular bisector of AB', o.join('\n')),
  'A line segment AB with arcs of equal radius drawn from A and from B above and below it, crossing at two points. A line through the two crossing points cuts AB at a right angle at its midpoint.',
  'Construct the perpendicular bisector with arcs of the same setting from A and from B, then join the crossing points.')];
