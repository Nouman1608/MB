// OCR GCSE Maths J560 2.03 Percentages: the multiplier triangle and the three question types.
import { C, t, ln, poly, make, box, card } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-percentages';
const o = [];
// formula triangle: new on top; original and multiplier below
const A = [215, 140], B = [50, 400], D = [380, 400];
o.push(poly([A, B, D], '#ffffff', C.ink, 4));
const my = 280, hx = (y) => [A[0] - ((y - A[1]) * 165) / 260, A[0] + ((y - A[1]) * 165) / 260];
o.push(ln(...hx(my).slice(0, 1), my, ...hx(my).slice(1), my, C.ink, 3));
o.push(ln(215, my, 215, 400, C.ink, 3));
o.push(t(215, 250, 'new', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(148, 350, 'original', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(284, 350, 'multiplier', { size: 21, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(t(215, 445, 'new = original × multiplier', { size: 20, weight: 700, anchor: 'middle' }));
const rows = [
  ['Find the new value', 'new = original × multiplier', C.tealDark, '#e6f1ef'],
  ['Find the % change', 'multiplier = new ÷ original', C.olive, '#f2e7b8'],
  ['Find the original value', 'original = new ÷ multiplier', C.rust, '#f6e3d8'],
];
rows.forEach(([a, b, col, fill], i) => {
  const y = 135 + i * 100;
  o.push(box(420, y, 450, 84, [[a, { weight: 700, size: 20, fill: col }], [b, { size: 21 }]], { fill, edge: col, size: 20 }));
});
o.push(box(420, 440, 220, 66, [['increase r%', { weight: 700 }], '× (1 + r/100)'], { size: 19, fill: '#ffffff' }));
o.push(box(650, 440, 220, 66, [['decrease r%', { weight: 700 }], '× (1 − r/100)'], { size: 19, fill: '#ffffff' }));
o.push(box(25, 530, 850, 70, ['Decide which value you know first. “After”, “now”, “sale price”', 'and “including VAT” usually give the new value.'], { size: 18, weight: 700, fill: '#eef3f2' }));
export const figures = [{
  name: '01-multiplier-triangle', after: '## Multipliers',
  svg: make('pct', 640, 'Percentages with multipliers', o),
  alt: 'A formula triangle with new at the top and original and multiplier below, so new equals original times multiplier. Three question types: find the new value, new equals original times multiplier; find the percentage change, multiplier equals new divided by original; find the original value, original equals new divided by multiplier. An increase of r percent has multiplier 1 plus r over 100; a decrease has multiplier 1 minus r over 100.',
  caption: 'new = original × multiplier. Decide which value you know, then multiply or divide. Increase r%: × (1 + r/100); decrease r%: × (1 − r/100).',
}];
