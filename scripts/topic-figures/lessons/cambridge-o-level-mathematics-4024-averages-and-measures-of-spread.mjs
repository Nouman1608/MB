// Cambridge O Level Mathematics 4024 9.3 Averages and measures of spread: estimated mean of grouped data (notes example).
import { assert, C, svg, panel, t, rect, cart, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-averages-and-measures-of-spread';
export const notesAfter = '## Method boxes';
export const needles = ['370', '18.5'];

const classes = [[0, 10, 3], [10, 20, 7], [20, 30, 10]];
const mids = classes.map(([a, b]) => (a + b) / 2);
const fx = classes.map(([, , f], i) => f * mids[i]);
const sumf = classes.reduce((a, c) => a + c[2], 0), sumfx = fx.reduce((a, b) => a + b, 0);
assert.deepEqual(mids, [5, 15, 25]); assert.deepEqual(fx, [15, 105, 250]); assert.equal(sumf, 20); assert.equal(sumfx, 370); assert.ok(near(sumfx / sumf, 18.5));
const maxf = Math.max(...classes.map((c) => c[2])); assert.equal(classes.find((c) => c[2] === maxf)[0], 20);
const g = cart({ ox: 90, oy: 520, sx: 11, sy: 30, xmin: 0, xmax: 30, ymin: 0, ymax: 11, xstep: 10, ystep: 2, grid: false, xl: 'x', yl: 'Frequency' });
const o = [g.svg];
classes.forEach(([a, b, f]) => {
  o.push(rect(g.X(a), g.Y(f), (b - a) * 11, f * 30, f === maxf ? C.mustard : C.tealLight, C.ink, 2.5));
  o.push(t(g.X((a + b) / 2), g.Y(f) - 10, String(f), { size: 20, weight: 700, anchor: 'middle' }));
});
mids.forEach((m) => { o.push(`<line x1="${g.X(m)}" y1="${g.Y(0)}" x2="${g.X(m)}" y2="${g.Y(0) - 12}" stroke="${C.rust}" stroke-width="4"/>`); });
o.push(t(g.X(15), g.Y(0) + 56, 'Red ticks: class midpoints 5, 15, 25', { size: 17, anchor: 'middle', fill: C.rust }));
o.push(rect(90, 118, 22, 22, C.mustard, C.ink, 2)); o.push(t(120, 136, 'Modal class: 20 ≤ x &lt; 30 (highest frequency, 10)', { size: 18 }));
o.push(panel(470, 200, 390, 330));
o.push(t(490, 240, 'Class', { size: 18, weight: 700 }));
o.push(t(840, 240, 'f × midpoint', { size: 18, weight: 700, anchor: 'end' }));
const lab = ['0 ≤ x &lt; 10', '10 ≤ x &lt; 20', '20 ≤ x &lt; 30'];
classes.forEach(([, , f], i) => {
  o.push(t(490, 285 + i * 40, lab[i], { size: 18 }));
  o.push(t(840, 285 + i * 40, `${f} × ${mids[i]} = ${fx[i]}`, { size: 18, anchor: 'end' }));
});
o.push(`<line x1="490" y1="395" x2="840" y2="395" stroke="${C.ink}" stroke-width="2"/>`);
o.push(t(490, 428, 'Σf = 20', { size: 20, weight: 700 }));
o.push(t(840, 428, 'Σ = 15 + 105 + 250 = 370', { size: 20, anchor: 'end', weight: 700 }));
o.push(t(665, 490, 'Estimated mean = 370 ÷ 20 = 18.5', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
export const figures = [fig('01-grouped-mean', '## Estimating the mean of grouped data',
  svg(W, 620, 'Estimated mean of grouped data', o.join('\n'), 'Frequencies 3, 7 and 10 in three classes of width 10'),
  'A bar chart with three classes: 0 to under 10 with frequency 3, 10 to under 20 with frequency 7, and 20 to under 30 with frequency 10, the modal class. A table multiplies each frequency by its midpoint (15, 105, 250), giving a total of 370, so the estimated mean is 370 divided by 20, which is 18.5.',
  'Grouped data: midpoints 5, 15, 25 give Σ(f × midpoint) = 15 + 105 + 250 = 370, so the estimated mean = 370 ÷ 20 = 18.5. The modal class is 20 ≤ x < 30.')];
