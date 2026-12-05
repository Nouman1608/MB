// Cambridge O Level Mathematics 4024 6.4 Length and midpoint: (1, 2) to (7, 10) has length 10 and midpoint (4, 6) (notes table).
import { assert, C, svg, panel, t, cart, markPoint, line, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-length-and-midpoint';
export const notesAfter = '## Worked examples: length';
export const needles = ['(1, 2)', '(7, 10)'];

const A = [1, 2], B = [7, 10];
const dx = B[0] - A[0], dy = B[1] - A[1];
assert.equal(dx, 6); assert.equal(dy, 8); assert.equal(dx * dx + dy * dy, 100); assert.ok(near(Math.hypot(dx, dy), 10));
const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; assert.deepEqual(M, [4, 6]);
const g = cart({ ox: 90, oy: 520, sx: 56, sy: 36, xmin: 0, xmax: 8, ymin: 0, ymax: 11, xstep: 1, ystep: 1, size: 15, edge: true });
const o = [g.svg];
// right-angled triangle legs (dashed), then the segment on top
o.push(`<path d="M${g.X(A[0])},${g.Y(A[1])} L${g.X(B[0])},${g.Y(A[1])} L${g.X(B[0])},${g.Y(B[1])}" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="8 6"/>`);
o.push(line(g.X(A[0]), g.Y(A[1]), g.X(B[0]), g.Y(B[1]), C.blue, 4.5));
o.push(markPoint(g, A[0], A[1], '(1, 2)', { dx: 12, dy: 32 }));
o.push(markPoint(g, B[0], B[1], '(7, 10)', { dx: 16, dy: 6 }));
o.push(markPoint(g, M[0], M[1], '(4, 6)', { dx: 16, dy: 24, fill: C.cream }));
o.push(t((g.X(A[0]) + g.X(B[0])) / 2, g.Y(A[1]) + 28, '6 across', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(g.X(B[0]) + 14, (g.Y(A[1]) + g.Y(B[1])) / 2 + 6, '8 up', { size: 19, weight: 700, fill: C.rust }));
o.push(t(g.X(2.2), g.Y(8.6), 'length 10', { size: 21, weight: 700, fill: C.blue }));
o.push(panel(560, 170, 310, 330));
const rows = [['Length of AB', 700, 19, C.ink], ['Differences: 6 and 8', 400, 18, C.ink], ['6² + 8² = 36 + 64 = 100', 400, 18, C.ink], ['Length = √100 = 10', 700, 20, C.blue], ['Midpoint of AB', 700, 19, C.ink], ['x mean = 4,  y mean = 6', 400, 18, C.ink], ['Midpoint = (4, 6)', 700, 20, C.olive]];
const ys = [212, 252, 292, 334, 390, 430, 472];
rows.forEach(([s, w, sz, f], i) => o.push(t(580, ys[i], s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-length-and-midpoint', '## The length of a line segment',
  svg(W, 610, 'Length and midpoint of a line segment', o.join('\n'), 'A(1, 2) and B(7, 10)'),
  'A line segment from A(1, 2) to B(7, 10) on a grid, with dashed legs showing 6 across and 8 up. By Pythagoras the length is the square root of 100, which is 10. The midpoint is marked at (4, 6).',
  'The segment from (1, 2) to (7, 10): differences 6 and 8, so the length is √(36 + 64) = 10, and the midpoint is (4, 6).')];
