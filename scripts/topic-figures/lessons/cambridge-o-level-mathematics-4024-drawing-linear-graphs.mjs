// Cambridge O Level Mathematics 4024 6.2 Drawing linear graphs: the intercept method for 2x + 3y = 12 (notes table).
import { assert, C, svg, panel, t, cart, markPoint, line, W, fig, mn } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-drawing-linear-graphs';
export const notesAfter = '## Intercept method';
export const needles = ['2x + 3y = 12', '(0, 4)', '(6, 0)', '(3, 2)'];

const on = (x, y) => 2 * x + 3 * y === 12;
assert.ok(on(0, 4) && on(6, 0) && on(3, 2));
const g = cart({ ox: 120, oy: 460, sx: 52, sy: 52, xmin: -1, xmax: 8, ymin: -1, ymax: 6, xstep: 1, ystep: 1, size: 15, edge: true });
const o = [g.svg];
// line from x=-1 (y = 14/3) to x=8 (y = -4/3), within the plotted window y in [-1, 6]
const yAt = (x) => (12 - 2 * x) / 3;
assert.ok(yAt(-1) <= 6 && yAt(7) >= -1);
o.push(line(g.X(-1), g.Y(yAt(-1)), g.X(7), g.Y(yAt(7)), C.blue, 4.5));
o.push(markPoint(g, 0, 4, '(0, 4)', { dx: 14, dy: -12 }));
o.push(markPoint(g, 6, 0, '(6, 0)', { dx: 16, dy: -20 }));
o.push(markPoint(g, 3, 2, '(3, 2)', { dx: 14, dy: -14, fill: C.cream }));
o.push(t(g.X(3.7), g.Y(3.0), '2x + 3y = 12', { size: 20, weight: 700, fill: C.blue }));
o.push(panel(610, 190, 260, 330));
const rows = [['Intercept method', 700, 19, C.ink], ['x = 0:  3y = 12', 400, 19, C.ink], ['y = 4  →  (0, 4)', 700, 19, C.tealDark], ['y = 0:  2x = 12', 400, 19, C.ink], ['x = 6  →  (6, 0)', 700, 19, C.tealDark], ['Check with (3, 2):', 400, 19, C.ink], ['2(3) + 3(2) = 12  ✓', 700, 19, C.olive]];
rows.forEach(([s, w, sz, f], i) => o.push(t(630, 235 + i * 42, s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-intercept-method', '## Method 2: the intercept method',
  svg(W, 600, 'Drawing 2x + 3y = 12 by intercepts', o.join('\n'), 'Plot the two intercepts, then check a third point'),
  'A straight line graph of 2x plus 3y equals 12 passing through the y-intercept (0, 4) and the x-intercept (6, 0), with the check point (3, 2) also on the line. Working beside the graph shows setting x to 0 and y to 0 in turn.',
  'The line 2x + 3y = 12 has intercepts (0, 4) and (6, 0); the check point (3, 2) lies on it because 2(3) + 3(2) = 12.')];
