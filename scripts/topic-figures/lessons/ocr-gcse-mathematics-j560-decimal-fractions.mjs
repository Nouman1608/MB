// OCR GCSE Maths J560 2.02 Decimal fractions: terminating or recurring, and recurring decimal to fraction.
import { C, t, make, box, card } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow, badge } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-decimal-fractions';
const o = [];
o.push(card(25, 125, 400, 430, 'Terminating or recurring?'));
o.push(box(55, 190, 340, 70, ['Simplify the fraction first'], { size: 21, weight: 700, fill: '#eef3f2' }));
o.push(arrow(225, 262, 225, 292, { w: 3 }));
o.push(box(55, 295, 340, 90, ['Look at the prime factors', 'of the denominator'], { size: 20, fill: '#f2e7b8' }));
o.push(arrow(150, 387, 150, 420, { w: 3, color: C.tealDark, marker: 'ahT' }), arrow(300, 387, 300, 420, { w: 3, color: C.rust, marker: 'ahR' }));
o.push(box(45, 423, 185, 112, ['only 2 and 5', ['(or none)', { size: 17, fill: C.muted }], [' ', {}], ['terminating', { weight: 700, fill: C.tealDark }]], { size: 19, fill: '#e6f1ef', edge: C.tealDark, lh: 24 }));
o.push(box(235, 423, 170, 112, ['any other prime', [' ', {}], [' ', {}], ['recurring', { weight: 700, fill: C.rust }]], { size: 19, fill: '#f6e3d8', edge: C.rust, lh: 24 }));
o.push(card(445, 125, 430, 430, 'Recurring to fraction (Higher)'));
const steps = ['Let x = the decimal.', 'Multiply by 10ⁿ, where n is the length of the recurring block.', 'If digits before the block do not repeat, multiply again so both lines have identical decimal parts.', 'Subtract the two lines and solve for x; simplify.'];
const lines = [['Let x = the decimal.'], ['Multiply by 10ⁿ, where n is', 'the length of the recurring block.'], ['If non-repeating digits come first,', 'multiply again so both lines have', 'identical decimal parts.'], ['Subtract and solve for x;', 'simplify.']];
let y = 190;
lines.forEach((L, i) => {
  const h = 28 + L.length * 26;
  o.push(badge(485, y + h / 2, 17, String(i + 1)));
  o.push(box(515, y, 340, h, L, { size: 18, fill: '#ffffff' }));
  y += h + 14;
});
export const figures = [{
  name: '01-terminating-recurring', after: '## Division that recurs',
  svg: make('decfrac', 590, 'Decimals and fractions', o, 'Simplify first; then look at the denominator'),
  alt: 'Two panels. Left: simplify the fraction, then look at the prime factors of the denominator; only 2 and 5 means a terminating decimal, any other prime means a recurring decimal. Right: four steps to turn a recurring decimal into a fraction, for Higher tier only: let x equal the decimal, multiply by 10 to the power n where n is the block length, multiply again if non-repeating digits come first, then subtract and solve.',
  caption: 'A simplified fraction terminates only if its denominator has prime factors 2 and 5 alone. The four-step method turns a recurring decimal into a fraction (Higher tier).',
}];
