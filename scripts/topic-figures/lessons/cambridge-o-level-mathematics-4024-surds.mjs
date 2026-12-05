// Cambridge O Level Mathematics 4024 surds: rectangle √12 by √27, area 18, perimeter 10√3 (notes "Exact geometry" row).
import { assert, C, svg, panel, t, poly, rightMark, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-surds';
export const notesAfter = '## Exact geometry';
export const needles = ['√12', '√27', '10√3'];

const w = Math.sqrt(27), h = Math.sqrt(12);
assert.ok(near(Math.sqrt(12), 2 * Math.sqrt(3))); assert.ok(near(Math.sqrt(27), 3 * Math.sqrt(3)));
assert.ok(near(w * h, 18)); assert.ok(near(2 * (w + h), 10 * Math.sqrt(3)));
const s = 66, x0 = 90, y0 = 200;
const R = [[x0, y0], [x0 + w * s, y0], [x0 + w * s, y0 + h * s], [x0, y0 + h * s]];
const o = [];
o.push(poly(R, C.cream, C.olive, 4));
o.push(rightMark(R[3], [1, 0], [0, -1], 20));
o.push(t(x0 + (w * s) / 2, y0 - 18, '√27 = 3√3', { size: 22, weight: 700, anchor: 'middle', fill: C.blue }));
o.push(t(x0 + w * s + 18, y0 + (h * s) / 2 + 8, '√12 = 2√3', { size: 22, weight: 700, fill: C.rust }));
o.push(t(x0 + (w * s) / 2, y0 + (h * s) / 2 + 12, 'area 18', { size: 30, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(panel(60, 480, 780, 190));
o.push(t(90, 523, 'Rectangle, √12 by √27', { size: 22, weight: 700 }));
o.push(t(90, 563, 'Area = √12 × √27 = √324 = 18', { size: 22 }));
o.push(t(90, 603, 'Perimeter = 2(2√3 + 3√3) = 10√3', { size: 22 }));
o.push(t(90, 648, 'The answers stay exact. The rectangle is drawn to scale.', { size: 18, fill: C.muted }));
export const figures = [fig('01-exact-rectangle', '## Multiplying surds',
  svg(W, 700, 'Exact geometry with surds', o.join('\n'), 'A rectangle with sides √12 and √27'),
  'A rectangle drawn to scale with width square root of 27, which is 3 root 3, and height square root of 12, which is 2 root 3. Its area is root 12 times root 27, which is root 324, which is 18. Its perimeter is 10 root 3.',
  'A rectangle √12 by √27 has area √12 × √27 = √324 = 18 and perimeter 2(2√3 + 3√3) = 10√3.')];
