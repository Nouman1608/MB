// Cambridge O Level Mathematics 4024 9.7 Cumulative frequency diagrams: the 80-student example (notes table), LQ, median, UQ read from a smooth curve.
import { assert, C, svg, panel, t, cart, cross, polyline, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-cumulative-frequency-diagrams';
export const notesAfter = '## Method: reading measures';
export const needles = ['80', '44', '68'];

const freq = [4, 12, 28, 24, 12];
const cf = freq.reduce((a, v) => (a.push((a.at(-1) || 0) + v), a), []);
assert.deepEqual(cf, [4, 16, 44, 68, 80]);
const xs = [0, 10, 20, 30, 40, 50], ys = [0, ...cf];
// smooth, never-decreasing curve through the six points: cubic Hermite with chosen node gradients
const m = [0.2, 0.5, 2.6, 2.7, 2.3, 0.4];
const f = (x) => { const i = Math.min(Math.floor(x / 10), xs.length - 2); const h = 10, s = (x - xs[i]) / h; return (2 * s ** 3 - 3 * s ** 2 + 1) * ys[i] + (s ** 3 - 2 * s ** 2 + s) * h * m[i] + (-2 * s ** 3 + 3 * s ** 2) * ys[i + 1] + (s ** 3 - s ** 2) * h * m[i + 1]; };
const inv = (y) => { let lo = 0, hi = 50; for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (f(mid) < y) lo = mid; else hi = mid; } return (lo + hi) / 2; };
xs.forEach((x, i) => assert.ok(near(f(x), ys[i], 1e-9)));
let prev = -1; for (let x = 0; x <= 50; x += 0.1) { const v = f(x); assert.ok(v >= prev - 1e-9, 'curve must not decrease'); prev = v; }
const lq = inv(20), med = inv(40), uq = inv(60);
assert.ok(Math.abs(lq - 21) <= 0.55 && Math.abs(med - 29) <= 0.55 && Math.abs(uq - 37) <= 0.55, `${lq} ${med} ${uq}`);
const g = cart({ ox: 110, oy: 490, sx: 12, sy: 4.2, xmin: 0, xmax: 50, ymin: 0, ymax: 80, xstep: 10, ystep: 20, grid: true, xl: 'Mark', yl: 'Cumulative frequency', size: 16 });
const o = [g.svg];
const curve = []; for (let x = 0; x <= 50; x += 0.5) curve.push([g.X(x), g.Y(f(x))]);
o.push(polyline(curve, C.blue, 4));
const marks = [[20, lq, C.rust], [40, med, C.olive], [60, uq, C.tealDark]];
for (const [h, x, col] of marks) {
  o.push(`<line x1="${g.X(0)}" y1="${g.Y(h)}" x2="${g.X(x)}" y2="${g.Y(h)}" stroke="${col}" stroke-width="3" stroke-dasharray="7 6"/>`);
  o.push(`<line x1="${g.X(x)}" y1="${g.Y(h)}" x2="${g.X(x)}" y2="${g.Y(0)}" stroke="${col}" stroke-width="3" stroke-dasharray="7 6"/>`);
}
xs.forEach((x, i) => o.push(cross(g.X(x), g.Y(ys[i]), 8, C.ink, 3.5)));
o.push(panel(40, 570, 820, 190));
o.push(t(60, 606, 'n = 80 students. Points plotted: (0, 0), (10, 4), (20, 16), (30, 44), (40, 68), (50, 80)', { size: 17 }));
const rows = [['LQ', 'height 20', 'about 21 marks', C.rust], ['Median', 'height 40', 'about 29 marks', C.olive], ['UQ', 'height 60', 'about 37 marks', C.tealDark]];
rows.forEach(([a, b, c, col], i) => {
  o.push(`<line x1="62" y1="${640 + i * 38 - 6}" x2="104" y2="${640 + i * 38 - 6}" stroke="${col}" stroke-width="4" stroke-dasharray="7 6"/>`);
  o.push(t(120, 646 + i * 38, `${a}: ${b}, read across then down  →  ${c}`, { size: 19, weight: 700, fill: col }));
});
export const figures = [fig('01-reading-quartiles', '## Reading the median, quartiles and percentiles',
  svg(W, 790, 'Reading quartiles from a cumulative frequency curve', o.join('\n'), 'Marks of 80 students out of 50 (crosses are the plotted points)'),
  'A cumulative frequency curve through the points (0, 0), (10, 4), (20, 16), (30, 44), (40, 68) and (50, 80), marked with crosses. Dashed lines read across at heights 20, 40 and 60 and down to the mark axis, giving about 21 for the lower quartile, 29 for the median and 37 for the upper quartile.',
  'Cumulative frequency curve for 80 students: reading across at heights 20, 40 and 60 gives LQ about 21, median about 29 and UQ about 37 marks.')];
