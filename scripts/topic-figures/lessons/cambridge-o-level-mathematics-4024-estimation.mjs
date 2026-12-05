// Cambridge O Level Mathematics 4024 1.4 Estimation: round to 1 s.f., then calculate (58.7 x 3.12 / 0.205 example from the notes table).
import { assert, C, svg, panel, t, arrow, box, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-estimation';
export const notesAfter = '## Method for estimating';
export const needles = ['58.7', '3.12', '0.205'];

const sf1 = (v) => { const e = Math.floor(Math.log10(Math.abs(v))); const p = 10 ** e; return Math.round(v / p) * p; };
const nums = [58.7, 3.12, 0.205];
const rounded = nums.map((v) => +sf1(v).toPrecision(1));
assert.deepEqual(rounded, [60, 3, 0.2]);
const est = (rounded[0] * rounded[1]) / rounded[2], exact = (nums[0] * nums[1]) / nums[2];
assert.ok(near(est, 900)); assert.equal(+exact.toPrecision(3), 893);
const o = [];
const xs = [190, 450, 710];
o.push(t(450, 150, 'Original calculation', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
const top = ['58.7', '× 3.12', '÷ 0.205'], bot = ['60', '× 3', '÷ 0.2'];
xs.forEach((x, i) => {
  o.push(box(x, 205, 200, 64, [top[i]], { size: 28, weight: 700 }));
  o.push(arrow(x, 245, x, 335, { color: C.tealDark, w: 3.5, marker: 'ahT' }));
  o.push(box(x, 380, 200, 64, [bot[i]], { size: 28, weight: 700, fill: C.cream, edge: C.olive }));
});
xs.forEach((x) => o.push(t(x + 16, 300, 'round to 1 s.f.', { size: 18, weight: 700, fill: C.tealDark })));
o.push(panel(120, 470, 660, 160));
o.push(t(450, 520, 'Estimate:  60 × 3 ÷ 0.2 = 900', { size: 27, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(t(450, 568, 'Exact (3 s.f.):  893', { size: 24, anchor: 'middle' }));
o.push(t(450, 604, 'Write down the rounded values and the result', { size: 18, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-estimate-by-rounding', '## Estimating the value of a calculation',
  svg(W, 670, 'Estimating by rounding', o.join('\n'), 'Round every number to 1 significant figure, then calculate'),
  'The calculation 58.7 times 3.12 divided by 0.205 is rounded to 60 times 3 divided by 0.2, giving an estimate of 900. The exact answer to 3 significant figures is 893.',
  'Estimating 58.7 × 3.12 ÷ 0.205 by rounding each number to 1 significant figure: 60 × 3 ÷ 0.2 = 900, close to the exact value 893 (3 s.f.).')];
