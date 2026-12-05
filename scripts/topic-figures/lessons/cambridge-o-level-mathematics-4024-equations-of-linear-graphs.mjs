// Cambridge O Level Mathematics 4024 6.3 Equations of linear graphs: line through (-1, 5) and (3, -3) is y = -2x + 3 (notes table).
import { assert, C, svg, panel, t, cart, markPoint, line, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-equations-of-linear-graphs';
export const notesAfter = '## Finding an equation: three methods';
export const needles = ['(-1, 5)', '(3, -3)', 'y = -2x + 3'];

const [x1, y1, x2, y2] = [-1, 5, 3, -3];
const m = (y2 - y1) / (x2 - x1); assert.equal(m, -2);
const c = y1 - m * x1; assert.equal(c, 3); assert.equal(y2, m * x2 + c);
const g = cart({ ox: 215, oy: 360, sx: 54, sy: 36, xmin: -3, xmax: 5, ymin: -4, ymax: 6, xstep: 1, ystep: 1, size: 15, edge: true });
const o = [g.svg];
const Y = (x) => m * x + c;
o.push(line(g.X(-1.5), g.Y(Y(-1.5)), g.X(3.5), g.Y(Y(3.5)), C.blue, 4.5));
// gradient triangle legs (dashed): across 4, down 8
o.push(`<path d="M${g.X(x1)},${g.Y(y1)} L${g.X(x2)},${g.Y(y1)} L${g.X(x2)},${g.Y(y2)}" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="8 6"/>`);
o.push(t((g.X(x1) + g.X(x2)) / 2, g.Y(y1) - 12, '4 across', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(g.X(x2) + 12, (g.Y(y1) + g.Y(y2)) / 2 + 6, '8 down', { size: 18, weight: 700, fill: C.rust }));
o.push(markPoint(g, x1, y1, '(−1, 5)', { dx: -16, dy: 30, anchor: 'end' }));
o.push(markPoint(g, x2, y2, '(3, −3)', { dx: -14, dy: 26, anchor: 'end' }));
o.push(markPoint(g, 0, 3, '(0, 3)', { dx: 14, dy: -10, fill: C.cream }));
o.push(t(g.X(-2.9), g.Y(-2.2), 'y = −2x + 3', { size: 20, weight: 700, fill: C.blue }));
o.push(panel(620, 160, 260, 330));
const rows = [['Two points', 700, 19, C.ink], ['m = (−3 − 5) ÷ (3 − (−1))', 400, 16, C.ink], ['  = −8 ÷ 4 = −2', 400, 17, C.ink], ['Use (−1, 5):', 400, 18, C.ink], ['5 = −2(−1) + c', 400, 18, C.ink], ['c = 3', 700, 18, C.tealDark], ['y = −2x + 3', 700, 21, C.blue]];
rows.forEach(([s, w, sz, f], i) => o.push(t(636, 205 + i * 40, s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-equation-from-two-points', '## Finding the equation from two points',
  svg(W, 560, 'Equation of a line from two points', o.join('\n'), 'Find the gradient, then substitute a point to find c'),
  'A straight line through the points (minus 1, 5) and (3, minus 3) crossing the y-axis at (0, 3). Dashed lines show 4 across and 8 down, so the gradient is minus 2, and the equation is y equals minus 2x plus 3.',
  'The line through (−1, 5) and (3, −3) has gradient −2 and y-intercept 3, so its equation is y = −2x + 3.')];
