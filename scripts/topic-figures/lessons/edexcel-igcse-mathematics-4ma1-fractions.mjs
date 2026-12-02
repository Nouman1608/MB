// Edexcel IGCSE Mathematics A (4MA1) 1.2 I: "how many fit" division, the ribbon example in the notes (3 3/4 m cut into 5/8 m pieces).
import { assert, C, svg, t, line, rect, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-fractions';

assert.equal(3 + 3 / 4, 15 / 4);
assert.equal(15 / 4 / (5 / 8), 6);
assert.equal(6 * (5 / 8), 15 / 4);
const o = [];
const x0 = 75, scale = 200; // px per metre
const total = 15 / 4, piece = 5 / 8;
o.push(t(450, 150, 'A 3¾ m ribbon cut into 5/8 m pieces', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
// bracket above the whole ribbon
const yb = 215;
o.push(line(x0, yb, x0 + total * scale, yb, C.ink, 3), line(x0, yb - 8, x0, yb + 8, C.ink, 3), line(x0 + total * scale, yb - 8, x0 + total * scale, yb + 8, C.ink, 3));
o.push(t(x0 + (total * scale) / 2, yb - 16, '3¾ m = 15/4 m', { size: 20, weight: 700, anchor: 'middle' }));
for (let i = 0; i < 6; i++) {
  o.push(rect(x0 + i * piece * scale, 245, piece * scale, 90, i % 2 ? C.tealLight : C.teal, C.ink, 3));
  o.push(t(x0 + (i + 0.5) * piece * scale, 285, '5/8 m', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + (i + 0.5) * piece * scale, 316, String(i + 1), { size: 18, anchor: 'middle', fill: C.tealDark, weight: 700 }));
}
o.push(t(450, 395, '15/4 ÷ 5/8 = 15/4 × 8/5 = 6 pieces', { size: 26, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(450, 440, 'Division answers “how many of these fit”: flip only the second fraction.', { size: 18, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-how-many-fit', '## Multiplying and dividing (1.2 I)',
  svg(W, 490, 'Dividing fractions: how many fit', o.join('\n')),
  'A bar for a 3¾ m ribbon cut into six equal pieces each labelled 5/8 m, with the working 15/4 ÷ 5/8 = 15/4 × 8/5 = 6.',
  'How many 5/8 m pieces fit in 3¾ m of ribbon: 15/4 ÷ 5/8 = 15/4 × 8/5 = 6 pieces.')];
