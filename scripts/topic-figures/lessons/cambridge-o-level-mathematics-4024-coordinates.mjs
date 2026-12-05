// Cambridge O Level Mathematics 4024 6.1 Coordinates: quadrants and the example points in the notes table.
import { assert, C, svg, panel, t, cart, markPoint, mn, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-coordinates';
export const notesAfter = '## Quadrants';
export const needles = ['(-3, 2)', '(4, -1)', '(-2, -6)'];

const quad = ([x, y]) => (x === 0 || y === 0 ? (x === 0 && y !== 0 ? (y > 0 ? '+y-axis' : '-y-axis') : y === 0 && x !== 0 ? (x > 0 ? '+x-axis' : '-x-axis') : 'origin') : x > 0 && y > 0 ? '1st' : x < 0 && y > 0 ? '2nd' : x < 0 && y < 0 ? '3rd' : '4th');
const pts = [[-3, 2], [4, -1], [-2, -6], [0, -5], [6, 0]];
assert.deepEqual(pts.map(quad), ['2nd', '4th', '3rd', '-y-axis', '+x-axis']);
const g = cart({ ox: 330, oy: 400, sx: 36, sy: 36, xmin: -7, xmax: 7, ymin: -7, ymax: 7 , xstep: 1, ystep: 1, lab: true, size: 14 });
const o = [g.svg];
// quadrant names in the corners (no points there)
const qn = (s, x, y) => t(g.X(x), g.Y(y), s, { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
o.push(qn('1st quadrant', 3.7, 4.6), qn('2nd quadrant', -3.7, 5.2), qn('3rd quadrant', -3.7, -3.4), qn('4th quadrant', 3.7, -4.4));
const lab = { '-3,2': [-10, -12, 'end'], '4,-1': [12, 26, 'start'], '-2,-6': [-14, 6, 'end'], '0,-5': [12, 6, 'start'], '6,0': [0, -14, 'middle'] };
pts.forEach(([x, y]) => { const [dx, dy, a] = lab[`${x},${y}`]; o.push(markPoint(g, x, y, `(${mn(x)}, ${mn(y)})`, { dx, dy, anchor: a, size: 18 })); });
o.push(panel(630, 180, 240, 440));
o.push(t(650, 220, 'Where each point is', { size: 18, weight: 700 }));
const where = ['(−3, 2)  2nd quadrant', '(4, −1)  4th quadrant', '(−2, −6)  3rd quadrant', '(0, −5)  on the negative', '            y-axis', '(6, 0)  on the positive', '            x-axis'];
where.forEach((s, i) => o.push(t(650, 265 + i * 36, s.trim() === s ? s : s.trim(), { size: 17, ...(s.startsWith('   ') ? {} : {}), fill: C.ink })));
o.push(t(650, 540, 'Points on an axis are in', { size: 16, fill: C.muted }));
o.push(t(650, 562, 'no quadrant.', { size: 16, fill: C.muted }));
export const figures = [fig('01-quadrants', '## Quadrants',
  svg(W, 720, 'Quadrants and plotting points', o.join('\n'), 'Start at the origin: x first (right or left), then y (up or down)'),
  'A coordinate grid with the four quadrants named. Points plotted: (minus 3, 2) in the 2nd quadrant, (4, minus 1) in the 4th, (minus 2, minus 6) in the 3rd, (0, minus 5) on the negative y-axis and (6, 0) on the positive x-axis.',
  'Five points on a coordinate grid: (−3, 2) is in the 2nd quadrant, (4, −1) in the 4th, (−2, −6) in the 3rd, (0, −5) is on the negative y-axis and (6, 0) is on the positive x-axis.')];
