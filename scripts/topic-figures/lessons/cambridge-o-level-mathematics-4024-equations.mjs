// Cambridge O Level Mathematics 4024 2.4 Equations: simultaneous equations 2x + 3y = 12 and 4x - y = 10 meet at (3, 2) (notes table).
import { assert, C, svg, panel, t, cart, markPoint, line, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-equations';
export const notesAfter = '## Simultaneous linear equations';
export const needles = ['2x + 3y = 12', '4x − y = 10', 'x = 3'];

// solve by elimination in code and confirm the printed answer
const [a1, b1, c1, a2, b2, c2] = [2, 3, 12, 4, -1, 10];
const det = a1 * b2 - a2 * b1;
const x = (c1 * b2 - c2 * b1) / det, y = (a1 * c2 - a2 * c1) / det;
assert.equal(x, 3); assert.equal(y, 2);
const g = cart({ ox: 90, oy: 470, sx: 56, sy: 50, xmin: 0, xmax: 7, ymin: -2, ymax: 6, xstep: 1, ystep: 1, size: 15, edge: true });
const o = [g.svg];
// line 1: 2x + 3y = 12 -> y = (12 - 2x)/3 on x in [0, 6.5]; line 2: 4x - y = 10 -> y = 4x - 10 on y in [-2, 6]
const y1 = (xx) => (c1 - a1 * xx) / b1, y2 = (xx) => (a2 * xx - c2) / -b2 * -1;
const l2 = (xx) => 4 * xx - 10;
assert.equal(l2(3), 2); assert.equal(y1(3), 2);
o.push(line(g.X(0), g.Y(y1(0)), g.X(6.5), g.Y(y1(6.5)), C.blue, 4.5));
o.push(line(g.X(2), g.Y(l2(2)), g.X(4), g.Y(l2(4)), C.rust, 4.5));
o.push(markPoint(g, 3, 2, '(3, 2)', { dx: 16, dy: -16 }));
o.push(t(g.X(0.15), g.Y(4.0) - 36, '2x + 3y = 12', { size: 19, weight: 700, fill: C.blue }));
o.push(t(g.X(4.15), g.Y(5.3), '4x − y = 10', { size: 19, weight: 700, fill: C.rust }));
o.push(panel(560, 190, 310, 330));
const rows = [['Both equations are true', 700, 19, C.ink], ['only where the lines cross:', 700, 19, C.ink], ['x = 3,  y = 2', 700, 26, C.tealDark], ['Check in the other equation:', 400, 18, C.ink], ['2(3) + 3(2) = 12  ✓', 400, 18, C.blue], ['4(3) − 2 = 10  ✓', 400, 18, C.rust]];
const ys = [235, 265, 325, 385, 425, 465];
rows.forEach(([s, w, sz, f], i) => o.push(t(580, ys[i], s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-simultaneous-lines', '## 4. Simultaneous linear equations',
  svg(W, 640, 'Simultaneous equations as two lines', o.join('\n'), '2x + 3y = 12 and 4x − y = 10 meet at one point'),
  'A graph of the lines 2x plus 3y equals 12 and 4x minus y equals 10 crossing at the point (3, 2). The solution x equals 3, y equals 2 satisfies both equations.',
  'The lines 2x + 3y = 12 and 4x − y = 10 cross at (3, 2), which is the solution x = 3, y = 2 of the pair of simultaneous equations.')];
