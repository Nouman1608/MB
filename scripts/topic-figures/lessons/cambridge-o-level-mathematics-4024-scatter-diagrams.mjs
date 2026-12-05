// Cambridge O Level Mathematics 4024 scatter diagrams: line of best fit through (5, 120) and (25, 40), gradient -4 (notes example).
import { assert, C, svg, panel, t, cart, markPoint, line, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-scatter-diagrams';
export const notesAfter = '### Example';
export const needles = ['(5, 120)', '(25, 40)', '−4'];

const m = (40 - 120) / (25 - 5); assert.equal(m, -4);
const d = (T) => 120 + m * (T - 5);
assert.equal(d(15), 80); assert.equal(d(10), 100); assert.equal(d(40), -20);
const g = cart({ ox: 100, oy: 540, sx: 14, sy: 2.8, xmin: 0, xmax: 30, ymin: 0, ymax: 140, xstep: 5, ystep: 20, size: 15, edge: true, xl: 'Temperature T (°C)', yl: 'Hot drinks sold, d' });
const o = [g.svg];
o.push(line(g.X(5), g.Y(120), g.X(25), g.Y(40), C.blue, 4.5));
const guide = (x1, y1, x2, y2, col) => `<path d="M${g.X(x1)},${g.Y(y1)} L${g.X(x2)},${g.Y(y2)}" stroke="${col}" stroke-width="3" stroke-dasharray="8 6" fill="none"/>`;
o.push(guide(15, 80, 15, 0, C.rust), guide(15, 80, 0, 80, C.rust), guide(10, 100, 10, 0, C.tealDark), guide(10, 100, 0, 100, C.tealDark));
o.push(markPoint(g, 5, 120, '(5, 120)', { dx: 12, dy: -14 }));
o.push(markPoint(g, 25, 40, '(25, 40)', { dx: 12, dy: -14 }));
o.push(markPoint(g, 15, 80, 'T = 15: d = 80', { dx: 16, dy: -12, fill: C.cream }));
o.push(markPoint(g, 10, 100, 'd = 100: T = 10', { dx: 16, dy: -12, fill: C.cream }));
o.push(panel(540, 170, 330, 360));
const rows = [['Line of best fit', 700, 20, C.ink], ['Negative correlation', 400, 18, C.ink], ['gradient = (40 − 120) ÷ (25 − 5) = −4', 400, 16, C.ink], ['At T = 15:', 700, 18, C.rust], ['d = 120 − 4 × 10 = 80 drinks', 400, 18, C.rust], ['For d = 100:', 700, 18, C.tealDark], ['100 = 120 − 4(T − 5), T = 10 °C', 400, 17, C.tealDark], ['Each 1 °C rise: about 4 fewer drinks', 400, 16, C.ink]];
const ys = [212, 248, 284, 330, 362, 410, 442, 490];
rows.forEach(([s, w, sz, f], i) => o.push(t(560, ys[i], s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-line-of-best-fit', '## Drawing the line of best fit',
  svg(W, 640, 'Using a line of best fit', o.join('\n'), 'Hot drinks sold at a café against temperature'),
  'A graph of hot drinks sold against temperature with a straight line of best fit through (5, 120) and (25, 40), sloping down. Dashed guides show that at 15 degrees the line gives 80 drinks, and that 100 drinks corresponds to 10 degrees. The gradient is minus 4.',
  'A line of best fit through (5, 120) and (25, 40) has gradient −4: at T = 15 it gives d = 80 drinks, and d = 100 corresponds to T = 10 °C.')];
