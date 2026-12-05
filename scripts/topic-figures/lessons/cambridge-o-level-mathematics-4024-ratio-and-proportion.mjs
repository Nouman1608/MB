// Cambridge O Level Mathematics 4024 ratio and proportion: $360 shared in 5 : 3 : 4 (notes table), one part = 30.
import { assert, C, svg, panel, t, rect, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-ratio-and-proportion';
export const notesAfter = '## Dividing a quantity in a ratio';
export const needles = ['360', '5 : 3 : 4'];

const ratio = [5, 3, 4], total = 360;
const parts = ratio.reduce((a, b) => a + b, 0); assert.equal(parts, 12);
const one = total / parts; assert.equal(one, 30);
const shares = ratio.map((r) => r * one); assert.deepEqual(shares, [150, 90, 120]); assert.equal(shares.reduce((a, b) => a + b, 0), total);
const x0 = 60, pw = 65, y0 = 190, h = 90, cols = [C.blue, C.rust, C.tealDark];
const o = [];
let k = 0;
ratio.forEach((r, i) => {
  o.push(`<rect x="${x0 + k * pw}" y="${y0}" width="${r * pw}" height="${h}" fill="${cols[i]}" fill-opacity="0.18" stroke="${cols[i]}" stroke-width="3"/>`);
  for (let j = 0; j < r; j++) o.push(t(x0 + (k + j) * pw + pw / 2, y0 + h / 2 + 8, '30', { size: 22, weight: 700, anchor: 'middle', fill: cols[i] }));
  for (let j = 1; j < r; j++) o.push(`<line x1="${x0 + (k + j) * pw}" y1="${y0}" x2="${x0 + (k + j) * pw}" y2="${y0 + h}" stroke="${cols[i]}" stroke-width="1.5" stroke-dasharray="5 5"/>`);
  o.push(t(x0 + (k + r / 2) * pw, y0 - 18, `${r} parts`, { size: 20, weight: 700, anchor: 'middle', fill: cols[i] }));
  o.push(t(x0 + (k + r / 2) * pw, y0 + h + 34, `$${shares[i]}`, { size: 26, weight: 700, anchor: 'middle', fill: cols[i] }));
  k += r;
});
o.push(t(450, y0 + h + 90, 'Each of the 12 equal parts is worth $30', { size: 20, anchor: 'middle', fill: C.muted }));
o.push(panel(60, 420, 780, 215));
o.push(t(90, 465, 'Share $360 in the ratio 5 : 3 : 4', { size: 22, weight: 700 }));
o.push(t(90, 505, '1. Add the parts: 5 + 3 + 4 = 12', { size: 20 }));
o.push(t(90, 540, '2. Divide the quantity by the total number of parts: 360 ÷ 12 = 30', { size: 20 }));
o.push(t(90, 575, '3. Multiply by each ratio number: 5 × 30 = 150, 3 × 30 = 90, 4 × 30 = 120', { size: 20 }));
o.push(t(90, 610, '4. Check the total: 150 + 90 + 120 = 360', { size: 20, weight: 700, fill: C.tealDark }));
export const figures = [fig('01-dividing-in-a-ratio',  '## Dividing a quantity in a given ratio',
  svg(W, 665, 'Dividing a quantity in a ratio', o.join('\n'), '$360 shared in the ratio 5 : 3 : 4'),
  'A bar split into 12 equal parts of $30 each. The first 5 parts are $150, the next 3 parts are $90 and the last 4 parts are $120. Working below shows adding the parts to get 12, dividing 360 by 12 to get 30, multiplying, and checking the total of 360.',
  '$360 shared in the ratio 5 : 3 : 4: 5 + 3 + 4 = 12 parts, one part is 360 ÷ 12 = 30, so the shares are $150, $90 and $120.')];
