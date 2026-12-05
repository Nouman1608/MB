// Cambridge O Level Mathematics 4024 7.2 Magnitude of a vector: A(2, -3), B(-4, 5) gives AB = (-6, 8) and |AB| = 10 (notes method box).
import { assert, C, svg, panel, t, cart, markPoint, arrow, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-magnitude-of-a-vector';
export const notesAfter = '## Method boxes';
export const needles = ['A(2, −3)', 'B(−4, 5)'];

const A = [2, -3], B = [-4, 5];
const AB = [B[0] - A[0], B[1] - A[1]];
assert.deepEqual(AB, [-6, 8]); assert.ok(near(Math.hypot(...AB), 10));
const g = cart({ ox: 330, oy: 400, sx: 50, sy: 38, xmin: -5, xmax: 4, ymin: -4, ymax: 6, xstep: 1, ystep: 1, size: 15, edge: true });
const o = [g.svg];
o.push(`<path d="M${g.X(A[0])},${g.Y(A[1])} L${g.X(B[0])},${g.Y(A[1])} L${g.X(B[0])},${g.Y(B[1])}" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="8 6"/>`);
o.push(arrow(g.X(A[0]), g.Y(A[1]), g.X(B[0]) + 10 * 0.6, g.Y(B[1]) + 10 * 0.8, { color: C.blue, w: 4.5 }));
o.push(markPoint(g, A[0], A[1], 'A (2, −3)', { dx: 12, dy: 30 }));
o.push(markPoint(g, B[0], B[1], 'B (−4, 5)', { dx: 14, dy: -14 }));
o.push(t((g.X(A[0]) + g.X(B[0])) / 2, g.Y(A[1]) + 30, '6 left', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(g.X(B[0]) + 14, (g.Y(A[1]) + g.Y(B[1])) / 2 + 6, '8 up', { size: 19, weight: 700, fill: C.rust }));
o.push(t(g.X(-1) + 18, g.Y(1) - 8, '10', { size: 22, weight: 700, fill: C.blue }));
o.push(panel(590, 200, 280, 330));
const rows = [['AB = B − A', 700, 20, C.ink], ['= (−4 − 2, 5 − (−3))', 400, 17, C.ink], ['= (−6, 8)', 400, 19, C.ink], ['|AB| = √(x² + y²)', 700, 20, C.ink], ['= √(36 + 64)', 400, 19, C.ink], ['= √100 = 10', 700, 22, C.blue]];
const ys = [245, 285, 325, 380, 420, 465];
rows.forEach(([s, w, sz, f], i) => o.push(t(610, ys[i], s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-magnitude-from-two-points', '## Magnitude from two points',
  svg(W, 620, 'Magnitude of a vector from two points', o.join('\n'), 'A(2, −3) and B(−4, 5)'),
  'Points A(2, minus 3) and B(minus 4, 5) on a grid with the vector AB drawn as an arrow. Dashed legs show 6 left and 8 up, so AB is the vector (minus 6, 8) and its magnitude is the square root of 36 plus 64, which is 10.',
  'For A(2, −3) and B(−4, 5), AB = (−6, 8) and |AB| = √(36 + 64) = 10.')];
