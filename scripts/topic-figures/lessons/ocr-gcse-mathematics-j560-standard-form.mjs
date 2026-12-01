// OCR GCSE Maths J560 3.02 Standard form: what the index tells you about the size, and how to convert.
import { C, t, ln, circ, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-standard-form';
const o = [];
o.push(t(450, 170, 'A × 10ⁿ', { size: 44, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(450, 205, 'A is between 1 and 10, and n is a whole number', { size: 19, anchor: 'middle', fill: C.muted }));
// number line (not to scale): 0, 1, 10
const y = 330, x0 = 70, x1 = 330, x10 = 570, xe = 850;
o.push(ln(x0, y, x1, y, C.rust, 9), ln(x1, y, x10, y, C.mustard, 9), arrow(x10, y, xe, y, { color: C.tealDark, w: 9, marker: 'ahT' }));
[[x0, '0'], [x1, '1'], [x10, '10']].forEach(([x, s]) => o.push(ln(x, y - 14, x, y + 14, C.ink, 4), t(x, y + 44, s, { size: 24, weight: 700, anchor: 'middle' })));
o.push(box(70, 250, 250, 56, [['n ≤ −1', { weight: 700, fill: C.rust }], ['between 0 and 1', {}]], { size: 18, fill: '#f6e3d8', edge: C.rust, lh: 23 }));
o.push(box(335, 250, 230, 56, [['n = 0', { weight: 700, fill: C.olive }], ['between 1 and 10', {}]], { size: 18, fill: '#f2e7b8', edge: C.olive, lh: 23 }));
o.push(box(580, 250, 270, 56, [['n ≥ 1', { weight: 700, fill: C.tealDark }], ['10 or more', {}]], { size: 18, fill: '#e6f1ef', edge: C.tealDark, lh: 23 }));
o.push(t(450, 400, 'not to scale', { size: 16, anchor: 'middle', fill: C.muted }));
o.push(box(25, 430, 425, 120, [['Ordinary → standard form', { weight: 700 }], 'place the point after the first', 'non-zero digit; count the places it moved:', 'left → positive n, right → negative n'], { size: 17, fill: '#ffffff', lh: 25 }));
o.push(box(465, 430, 410, 120, [['Standard form → ordinary', { weight: 700 }], 'move the point n places:', 'right for positive n,', 'left for negative n'], { size: 17, fill: '#ffffff', lh: 25 }));
export const figures = [{
  name: '01-size-and-conversion', after: '## The form and what it tells you',
  svg: make('std', 580, 'Standard form', o),
  alt: 'Standard form is A times 10 to the power n, with A between 1 and 10 and n a whole number. On a number line (not to scale): n of minus 1 or less gives a number between 0 and 1; n equal to 0 gives a number between 1 and 10; n of 1 or more gives a number of 10 or more. Converting: to standard form, put the point after the first non-zero digit and count the places it moved, left for positive n and right for negative n; from standard form, move the point n places, right for positive n and left for negative n.',
  caption: 'In A × 10ⁿ, the index n tells you the size: negative n gives a number between 0 and 1, n = 0 between 1 and 10, positive n 10 or more.',
}];
