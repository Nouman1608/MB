// Edexcel IGCSE Mathematics A (4MA1) 1.6 F: multipliers and a reverse percentage (notes: after +20%, GBP 84 -> 84 / 1.2 = GBP 70; +6% = x1.06, -6% = x0.94).
import { assert, C, svg, t, arrow, box, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-percentages';

assert.ok(Math.abs(70 * 1.2 - 84) < 1e-9 && Math.abs(84 / 1.2 - 70) < 1e-9);
assert.ok(Math.abs(1 + 6 / 100 - 1.06) < 1e-12 && Math.abs(1 - 6 / 100 - 0.94) < 1e-12);
const o = [];
o.push(t(450, 150, 'Increase by 20%: multiply by 1.2', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(box(180, 270, 220, 90, ['£70', 'original'], { size: 26 }));
o.push(box(720, 270, 220, 90, ['£84', 'after +20%'], { size: 26 }));
o.push(arrow(300, 240, 598, 240, { color: C.tealDark, marker: 'ahT', w: 5 }));
o.push(t(450, 222, '× 1.2', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(arrow(598, 310, 300, 310, { color: C.rust, marker: 'ahR', w: 5 }));
o.push(t(450, 352, '÷ 1.2', { size: 28, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(450, 410, 'Reverse percentage: divide by the multiplier. 84 ÷ 1.2 = £70', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(box(250, 500, 360, 80, ['Increase by 6%:  × 1.06'], { size: 21, edge: C.tealDark }));
o.push(box(650, 500, 360, 80, ['Decrease by 6%:  × 0.94'], { size: 21, edge: C.rust }));
o.push(t(450, 575, 'Multiplier = 1 + p/100 for an increase, 1 − p/100 for a decrease.', { size: 17, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-multiplier-and-reverse', '## Reverse percentages (1.6 F)',
  svg(W, 610, 'Percentage multipliers and the reverse', o.join('\n')),
  'An original £70 is multiplied by 1.2 to give £84 after a 20% increase, and dividing £84 by 1.2 returns £70. Boxes show that a 6% increase has multiplier 1.06 and a 6% decrease has multiplier 0.94.',
  'A 20% increase is × 1.2, so £70 becomes £84 and a reverse percentage divides: 84 ÷ 1.2 = £70. A 6% increase is × 1.06 and a 6% decrease is × 0.94.')];
