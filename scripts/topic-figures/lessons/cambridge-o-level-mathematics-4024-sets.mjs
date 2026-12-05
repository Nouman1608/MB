// Cambridge O Level Mathematics 4024 sets: group of 36, 21 have a bike, 17 a scooter, 4 neither, so 6 both (notes worked example).
import { assert, C, svg, panel, t, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-sets';
export const notesAfter = '### Worked example, two sets';
export const needles = ['21 have a bike', '17 have a scooter'];

const total = 36, B = 21, S = 17, neither = 4;
const either = total - neither, both = B + S - either;
assert.equal(either, 32); assert.equal(both, 6);
const bOnly = B - both, sOnly = S - both; assert.equal(bOnly, 15); assert.equal(sOnly, 11);
assert.equal(bOnly + both + sOnly + neither, total);
const r = 110, cy = 300, cb = 250, cs = 410;
const o = [];
o.push(`<rect x="60" y="150" width="520" height="330" rx="8" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
o.push(t(76, 178, 'ξ = 36', { size: 20, weight: 700 }));
o.push(`<circle cx="${cb}" cy="${cy}" r="${r}" fill="${C.blue}" fill-opacity="0.18" stroke="${C.blue}" stroke-width="4"/>`);
o.push(`<circle cx="${cs}" cy="${cy}" r="${r}" fill="${C.rust}" fill-opacity="0.18" stroke="${C.rust}" stroke-width="4"/>`);
o.push(t(cb - 50, 252, 'B', { size: 24, weight: 700, fill: C.blue, anchor: 'middle' }));
o.push(t(cs + 50, 252, 'S', { size: 24, weight: 700, fill: C.rust, anchor: 'middle' }));
const num = (x, y, v, col) => t(x, y, v, { size: 34, weight: 700, anchor: 'middle', fill: col });
o.push(num(cb - 50, cy + 12, bOnly, C.blue), num((cb + cs) / 2, cy + 12, both, C.ink), num(cs + 50, cy + 12, sOnly, C.rust), num(112, 440, neither, C.muted));
o.push(panel(610, 150, 260, 330));
const rows = [['B = has a bike', 700, 18, C.blue], ['S = has a scooter', 700, 18, C.rust], ['ξ = the group of 36', 700, 18, C.ink], ['At least one:', 400, 18, C.ink], ['36 − 4 = 32', 400, 18, C.ink], ['Both: 21 + 17 − 32 = 6', 700, 18, C.tealDark], ['Bike only 21 − 6 = 15', 400, 17, C.blue], ['Scooter only 17 − 6 = 11', 400, 17, C.rust]];
const ys = [195, 228, 261, 310, 340, 380, 425, 455];
rows.forEach(([s, w, sz, f], i) => o.push(t(628, ys[i], s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-two-set-venn', '## Venn diagrams with two sets',
  svg(W, 520, 'Counting with a two-set Venn diagram', o.join('\n'), 'In a group of 36, 21 have a bike and 17 have a scooter; 4 have neither'),
  'A Venn diagram of a group of 36 with two overlapping circles. Bike only is 15, both is 6, scooter only is 11, and 4 are outside both circles. The total is 36. Working shows at least one is 36 minus 4, which is 32, and both is 21 plus 17 minus 32, which is 6.',
  'In a group of 36, 21 have a bike, 17 have a scooter and 4 have neither: 32 have at least one, so 21 + 17 − 32 = 6 have both, giving 15 bike only and 11 scooter only.')];
