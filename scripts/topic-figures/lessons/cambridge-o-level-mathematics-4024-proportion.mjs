// Cambridge O Level Mathematics 4024 proportion: y proportional to the square root of x, y = 12 when x = 9, so k = 4 (notes table).
import { assert, C, svg, panel, t, cart, curve, markPoint, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-proportion';
export const notesAfter = '## Quick examples';
export const needles = ['y = 12 when x = 9', 'x = 25'];

const k = 12 / Math.sqrt(9); assert.equal(k, 4);
const f = (x) => k * Math.sqrt(x);
assert.equal(f(25), 20); assert.equal(f(6.25), 10); assert.equal(f(9), 12);
const g = cart({ ox: 100, oy: 500, sx: 16, sy: 16, xmin: 0, xmax: 28, ymin: 0, ymax: 24, xstep: 5, ystep: 4, size: 15, edge: true });
const o = [g.svg];
o.push(curve(f, 0, 27, g.X, g.Y, { stroke: C.blue, w: 4.5, n: 200, ymax: 24 }));
// dashed guides: from the y-axis across to the curve, then down to the x-axis (labels sit at the frame edge, so nothing is crossed)
const guide = (x, y, col) => `<path d="M${g.X(0)},${g.Y(y)} L${g.X(x)},${g.Y(y)} L${g.X(x)},${g.Y(0)}" fill="none" stroke="${col}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
o.push(guide(6.25, 10, C.olive), guide(9, 12, C.rust), guide(25, 20, C.tealDark));
o.push(markPoint(g, 6.25, 10, '(6.25, 10)', { dx: -16, dy: -10, anchor: 'end', fill: C.cream, size: 16 }));
o.push(markPoint(g, 9, 12, '(9, 12)', { dx: 20, dy: 34, size: 16 }));
o.push(markPoint(g, 25, 20, '(25, 20)', { dx: -14, dy: -16, anchor: 'end', fill: C.cream, size: 16 }));
o.push(t(g.X(2), g.Y(22), 'y = 4√x', { size: 22, weight: 700, fill: C.blue }));
o.push(panel(590, 170, 280, 340));
const rows = [['y ∝ √x, so y = k√x', 700, 19, C.ink], ['y = 12 when x = 9:', 400, 18, C.ink], ['12 = k√9,  k = 4', 400, 18, C.ink], ['y = 4√x', 700, 22, C.blue], ['x = 25  →  y = 20', 400, 18, C.tealDark], ['y = 10  →  x = 6.25', 400, 18, C.olive]];
const ys = [215, 262, 297, 350, 405, 440];
rows.forEach(([s, w, sz, fl], i) => o.push(t(608, ys[i], s, { size: sz, weight: w, fill: fl })));
export const figures = [fig('01-square-root-proportion', '### Square root proportion',
  svg(W, 590, 'Square root proportion', o.join('\n'), 'y is proportional to the square root of x'),
  'A graph of y equals 4 times the square root of x. It passes through (9, 12), the given pair, and through (25, 20) and (6.25, 10), the values found in the example. Dashed lines read across from the y-axis and down to the x-axis.',
  'If y ∝ √x and y = 12 when x = 9, then k = 4 and y = 4√x: x = 25 gives y = 20, and y = 10 gives x = 6.25.')];
