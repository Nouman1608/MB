// Cambridge O Level Mathematics 4024 6.6 Parallel lines: the line parallel to y = 4x - 1 through (1, -3) is y = 4x - 7 (notes example).
import { assert, C, svg, panel, t, cart, markPoint, line, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-parallel-lines';
export const notesAfter = '## Method box: the parallel line through a point';
export const needles = ['y = 4x − 1', '(1, −3)', 'y = 4x − 7'];

const m = 4, c0 = -1, P = [1, -3];
const c = P[1] - m * P[0]; assert.equal(c, -7);
assert.equal(m * P[0] + c, P[1]);
const g = cart({ ox: 150, oy: 380, sx: 62, sy: 21, xmin: -1, xmax: 4, ymin: -9, ymax: 9, xstep: 1, ystep: 1, size: 14, edge: true });
const o = [g.svg];
const f1 = (x) => m * x + c0, f2 = (x) => m * x + c;
// both lines drawn over the visible window
o.push(line(g.X(-0.5), g.Y(f1(-0.5)), g.X(2.5), g.Y(f1(2.5)), C.blue, 4.5));
o.push(line(g.X(0.5), g.Y(f2(0.5)), g.X(4), g.Y(f2(4)), C.rust, 4.5));
o.push(markPoint(g, P[0], P[1], '(1, −3)', { dx: 14, dy: 26 }));
o.push(t(g.X(0.0), g.Y(f1(0.0)) - 8, '', {}));
o.push(t(g.X(1.95), g.Y(8.0), 'y = 4x − 1', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
o.push(t(g.X(0.95), g.Y(-6.6), 'y = 4x − 7', { size: 20, weight: 700, fill: C.rust }));
o.push(panel(560, 190, 310, 330));
const rows = [['Parallel lines:', 700, 20, C.ink], ['same gradient, m = 4', 700, 20, C.ink], ['Through (1, −3):', 400, 19, C.ink], ['−3 = 4(1) + c', 400, 19, C.ink], ['c = −7', 400, 19, C.ink], ['y = 4x − 7', 700, 24, C.rust]];
const ys = [235, 270, 330, 370, 410, 465];
rows.forEach(([s, w, sz, f], i) => o.push(t(580, ys[i], s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-parallel-line-through-a-point', '## Finding the equation of the parallel line',
  svg(W, 640, 'The parallel line through a point', o.join('\n'), 'Parallel to y = 4x − 1 through (1, −3)'),
  'Two parallel straight lines with gradient 4 on a coordinate grid: y equals 4x minus 1 and y equals 4x minus 7. The second passes through the point (1, minus 3). Working: minus 3 equals 4 times 1 plus c, so c is minus 7.',
  'The line parallel to y = 4x − 1 through (1, −3) has the same gradient 4: −3 = 4(1) + c gives c = −7, so y = 4x − 7.')];
