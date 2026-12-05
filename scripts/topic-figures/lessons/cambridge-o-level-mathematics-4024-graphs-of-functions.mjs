// Cambridge O Level Mathematics 4024 6.5 Graphs of functions: solve x^2 - 5x + 4 = 0 by drawing y = x + 4/x and the line y = 5 (notes table).
import { assert, C, svg, panel, t, cart, curve, markPoint, line, dash, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-graphs-of-functions';
export const notesAfter = '## Method: solving equations from a curve';
export const needles = ['x + 4/x', '5'];

const f = (x) => x + 4 / x;
// roots of x^2 - 5x + 4 = 0 and the rearrangement x + 4/x = 5
const roots = [1, 4];
roots.forEach((x) => { assert.ok(near(x * x - 5 * x + 4, 0)); assert.ok(near(f(x), 5)); });
const g = cart({ ox: 100, oy: 500, sx: 85, sy: 42, xmin: 0, xmax: 5.5, ymin: 0, ymax: 9, xstep: 1, ystep: 1, size: 15, edge: true });
const o = [g.svg];
o.push(curve(f, 0.46, 5.3, g.X, g.Y, { stroke: C.blue, w: 4.5, ymax: 9, n: 300 }));
o.push(line(g.X(0), g.Y(5), g.X(5.4), g.Y(5), C.rust, 3.5));
roots.forEach((x) => o.push(dash(g.X(x), g.Y(5), g.X(x), g.Y(0), C.ink, 2.5)));
roots.forEach((x) => o.push(markPoint(g, x, 5, '', { fill: C.mustard })));
o.push(t(g.X(1) + 10, g.Y(0.7), 'x = 1', { size: 18, weight: 700 }));
o.push(t(g.X(4) + 10, g.Y(0.7), 'x = 4', { size: 18, weight: 700 }));
o.push(t(g.X(0.55) + 12, g.Y(f(0.55)) + 6, 'y = x + 4/x', { size: 19, weight: 700, fill: C.blue }));
o.push(t(g.X(4.6), g.Y(5) + 26, 'y = 5', { size: 19, weight: 700, fill: C.rust }));
o.push(panel(590, 170, 280, 340));
const rows = [['Solve x² − 5x + 4 = 0', 700, 19, C.ink], ['Divide by x:', 400, 18, C.ink], ['x + 4/x = 5', 700, 20, C.ink], ['Curve drawn: y = x + 4/x', 400, 17, C.blue], ['Line to draw: y = 5', 400, 17, C.rust], ['Read the x-values where', 400, 17, C.ink], ['they meet: x = 1 and x = 4', 700, 17, C.tealDark]];
const ys = [215, 262, 302, 355, 390, 440, 466];
rows.forEach(([s, w, sz, fl], i) => o.push(t(610, ys[i], s, { size: sz, weight: w, fill: fl })));
export const figures = [fig('01-solving-from-a-curve', '## Solving equations graphically',
  svg(W, 600, 'Solving an equation from a curve', o.join('\n'), 'Rearrange so one side matches the curve, then draw the line'),
  'A graph of the curve y equals x plus 4 over x with the horizontal line y equals 5 drawn across it. The line meets the curve at x equals 1 and x equals 4, which are the solutions of x squared minus 5x plus 4 equals 0.',
  'To solve x² − 5x + 4 = 0 from the curve y = x + 4/x: divide by x to get x + 4/x = 5, draw y = 5, and read x = 1 and x = 4 where it meets the curve.')];
