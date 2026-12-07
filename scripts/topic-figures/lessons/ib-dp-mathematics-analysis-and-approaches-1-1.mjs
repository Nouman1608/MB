// IB AA 1.1: the notes' ordering example, 8.9 x 10^-6 < 1.2 x 10^-5 < 3.4 x 10^-5.
import { C, S, ibfig, t, line, dot, halo, ck, near, ok, box, sb, sp1 } from './_ib-aa-s18.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-1';
const nums = [[8.9, -6], [1.2, -5], [3.4, -5]];
const val = ([a, k]) => a * 10 ** k;
for (const [a] of nums) ok(a >= 1 && a < 10);
ok(val(nums[0]) < val(nums[1]) && val(nums[1]) < val(nums[2]), 'order');
ok(nums[0][1] < nums[1][1] && nums[1][1] === nums[2][1] && nums[1][0] < nums[2][0]);
const lg = nums.map((n) => Math.log10(val(n)));
near(lg[0], -5.05, 0.005); near(lg[1], -4.92, 0.005); near(lg[2], -4.47, 0.005);
const fmt = ([a, k]) => `${a} × 10${sp1(String(k).replace('-', '−'))}`;
const o = [];
const cw = 230, xs = [70, 335, 600];
nums.forEach((n, i) => {
  o.push(box(xs[i] + cw / 2, 160, cw, 90, [''], { fill: '#ffffff' }));
  o.push(t(xs[i] + cw / 2, 158, fmt(n), { size: 28, weight: 700, anchor: 'middle' }));
  o.push(t(xs[i] + cw / 2, 190, `k = ${String(n[1]).replace('-', '−')}`, { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
});
o.push(t((xs[0] + cw + xs[1]) / 2, 170, '&lt;', { size: 40, weight: 700, anchor: 'middle' }), t((xs[1] + cw + xs[2]) / 2, 170, '&lt;', { size: 40, weight: 700, anchor: 'middle' }));
o.push(t(xs[0] + cw / 2 + 132, 236, 'Smaller k: smaller number', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(t(xs[1] + cw / 2 + 132, 236, 'Same k: compare a (1.2 &lt; 3.4)', { size: 18, anchor: 'middle', fill: C.muted }));
// log strip
const x0 = 70, x1 = 830, y = 370, X = (l) => x0 + ((l + 6) / 2) * (x1 - x0);
o.push(t(450, 292, 'The same three numbers on a scale of powers of 10', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(line(x0 - 20, y, x1 + 20, y, C.ink, 3));
for (const k of [-6, -5, -4]) o.push(line(X(k), y - 9, X(k), y + 9, C.ink, 2.5), t(X(k), y + 38, `10${sp1(String(k).replace('-', '−'))}`, { size: 20, anchor: 'middle' }));
lg.forEach((l, i) => o.push(dot(X(l), y, C.mustard, 9)));
o.push(halo(X(lg[0]) - 10, y - 24, fmt(nums[0]), { size: 18, weight: 700, anchor: 'end' }));
o.push(halo(X(lg[1]) + 4, y - 24, fmt(nums[1]), { size: 18, weight: 700, anchor: 'start' }));
o.push(halo(X(lg[2]), y - 24, fmt(nums[2]), { size: 18, weight: 700, anchor: 'middle' }));
export const figures = [ibfig('01-ordering', '## Comparing and estimating',
  S(446, `Ordering numbers in the form a × 10${sp1('k')}`, o.join('\n')),
  'Three cards show 8.9 × 10⁻⁶, 1.2 × 10⁻⁵ and 3.4 × 10⁻⁵ in increasing order, with their powers k = −6, −5 and −5 highlighted. A line of powers of 10 places the three numbers in the same order.',
  'Ordering 8.9 × 10⁻⁶ < 1.2 × 10⁻⁵ < 3.4 × 10⁻⁵: compare k first, then a when k is equal.')];
