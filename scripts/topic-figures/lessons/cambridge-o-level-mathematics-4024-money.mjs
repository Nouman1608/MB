// Cambridge O Level Mathematics 4024 1.9 Money: two-step currency conversion, 460 euros to dollars to pounds (notes).
import { assert, C, svg, panel, t, arrow, box, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-money';
export const notesAfter = '### Two-step conversion';
export const needles = ['€460', '£395'];

assert.ok(near(460 / 0.92, 500)); assert.ok(near(500 * 0.79, 395)); assert.ok(near(500 * 0.92, 460));
const o = [];
o.push(t(450, 160, '$1 = €0.92  and  $1 = £0.79', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
const xs = [150, 450, 750];
box;
o.push(box(xs[0], 290, 190, 100, ['€460'], { size: 36 }));
o.push(box(xs[1], 290, 190, 100, ['$500'], { size: 36, fill: C.cream, edge: C.olive }));
o.push(box(xs[2], 290, 190, 100, ['£395'], { size: 36 }));
o.push(arrow(xs[0] + 105, 290, xs[1] - 105, 290, { color: C.tealDark, w: 4, marker: 'ahT' }));
o.push(arrow(xs[1] + 105, 290, xs[2] - 105, 290, { color: C.tealDark, w: 4, marker: 'ahT' }));
o.push(t((xs[0] + xs[1]) / 2, 262, '÷ 0.92', { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t((xs[1] + xs[2]) / 2, 262, '× 0.79', { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(xs[0], 370, 'euros', { size: 19, anchor: 'middle', fill: C.muted }));
o.push(t(xs[1], 370, 'dollars', { size: 19, anchor: 'middle', fill: C.muted }));
o.push(t(xs[2], 370, 'pounds', { size: 19, anchor: 'middle', fill: C.muted }));
o.push(panel(100, 420, 700, 120));
o.push(t(450, 465, 'Euros to dollars: divide by 0.92.  Dollars to pounds: multiply by 0.79.', { size: 19, anchor: 'middle' }));
o.push(t(450, 505, '€460 → $500 → £395', { size: 26, weight: 700, anchor: 'middle', fill: C.olive }));
export const figures = [fig('01-two-step-conversion', '## Converting currencies',
  svg(W, 590, 'Two-step currency conversion', o.join('\n'), 'Go through dollars when no direct rate is given'),
  'A chain from 460 euros to 500 dollars by dividing by 0.92, then to 395 pounds by multiplying by 0.79, given $1 equals 0.92 euros and $1 equals 0.79 pounds.',
  'With $1 = €0.92 and $1 = £0.79: €460 → $500 (÷ 0.92) → £395 (× 0.79).')];
