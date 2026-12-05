// Cambridge O Level Mathematics 4024 sketching curves: y = −x² + 6x − 5 = −(x − 3)² + 4, maximum (3, 4), roots 1 and 5, y-intercept −5 (notes example).
import { assert, C, svg, panel, t, cart, curve, markPoint, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-sketching-curves';
export const notesAfter = '## Completing the square for the turning point';
export const needles = ['−x² + 6x − 5', '(3, 4)'];

const f = (x) => -x * x + 6 * x - 5;
assert.equal(f(3), 4); assert.equal(f(1), 0); assert.equal(f(5), 0); assert.equal(f(0), -5);
for (const x of [-1, 0.5, 2, 4.2, 6.3]) assert.ok(near(f(x), -((x - 3) ** 2) + 4));
const g = cart({ ox: 160, oy: 380, sx: 52, sy: 38, xmin: -1, xmax: 7, ymin: -6, ymax: 5, xstep: 1, ystep: 1, size: 15, edge: true });
const o = [g.svg];
o.push(`<line x1="${g.X(3)}" y1="${g.Y(5)}" x2="${g.X(3)}" y2="${g.Y(-5.5)}" stroke="${C.tealDark}" stroke-width="3" stroke-dasharray="8 6"/>`);
o.push(curve(f, -0.16, 6.16, g.X, g.Y, { stroke: C.rust, w: 5, ymin: -6, ymax: 5 }));
o.push(markPoint(g, 3, 4, '(3, 4)', { dx: 16, dy: -12 }));
o.push(markPoint(g, 1, 0, '(1, 0)', { dx: 18, dy: 32, fill: C.cream }));
o.push(markPoint(g, 5, 0, '(5, 0)', { dx: 16, dy: -14, fill: C.cream }));
o.push(markPoint(g, 0, -5, '(0, −5)', { dx: 16, dy: 8, fill: C.cream }));
o.push(t(g.X(3) - 10, g.Y(4.6), 'x = 3', { size: 18, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(panel(590, 170, 280, 330));
const rows = [['y = −x² + 6x − 5', 700, 20, C.ink], ['= −(x − 3)² + 4', 700, 20, C.rust], ['a &lt; 0, so a ∩ shape', 400, 18, C.ink], ['Maximum (3, 4)', 700, 18, C.rust], ['Line of symmetry x = 3', 400, 18, C.tealDark], ['Roots 1 and 5', 400, 18, C.ink], ['y-intercept −5', 400, 18, C.ink]];
const ys = [215, 255, 300, 340, 378, 416, 454];
rows.forEach(([s, w, sz, fl], i) => o.push(t(610, ys[i], s, { size: sz, weight: w, fill: fl })));
export const figures = [fig('01-quadratic-sketch', '## Quadratic graphs',
  svg(W, 660, 'Sketching a quadratic by completing the square', o.join('\n'), 'y = −x² + 6x − 5 = −(x − 3)² + 4'),
  'The curve of y equals minus x squared plus 6x minus 5, drawn as an upside-down U. The maximum is at (3, 4) on the dashed line of symmetry x equals 3. It crosses the x-axis at 1 and 5 and the y-axis at minus 5.',
  'y = −x² + 6x − 5 = −(x − 3)² + 4 has a maximum at (3, 4), line of symmetry x = 3, roots 1 and 5 and y-intercept −5.')];
