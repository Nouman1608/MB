// OCR GCSE Maths J560 2.04 Ordering fractions, decimals and percentages: symbols, words and the method.
import { C, t, make, box, card } from '../ocr-gcse-maths-j560-helpers.mjs';
import { badge } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-ordering-fractions-decimals-and-percentages';
const o = [];
o.push(card(25, 125, 425, 455, 'Symbols and words'));
const rows = [
  ['&lt;', 'less than, under, below'],
  ['>', 'more than, over, above, exceeds'],
  ['≤', 'at most, no more than,', 'maximum, up to and including'],
  ['≥', 'at least, no fewer than, minimum'],
  ['=', 'equal to'],
  ['≠', 'not equal to'],
];
let y = 195;
rows.forEach(([s, a, b]) => {
  const h = b ? 70 : 52;
  o.push(box(45, y, 70, h - 8, [[s, { weight: 700 }]], { size: 30, fill: '#f2e7b8' }));
  o.push(t(135, y + (b ? 24 : 31), a, { size: 18 }));
  if (b) o.push(t(135, y + 48, b, { size: 18 }));
  y += h;
});
o.push(card(470, 125, 405, 455, 'Method summary'));
const steps = ['Convert every value to one form (usually decimals).', 'Write every decimal to the same number of places (4 is safe).', 'Negatives first; among negatives the larger size is smaller.', 'Compare digit by digit from the left.', 'Write the list in the ORIGINAL forms.'];
const wrap = [['Convert every value to', 'one form (usually decimals).'], ['Write every decimal to the', 'same number of places', '(4 is safe).'], ['Negatives first; among', 'negatives the larger size', 'is smaller.'], ['Compare digit by digit', 'from the left.'], ['Write the list in the', 'ORIGINAL forms.']];
let y2 = 190;
wrap.forEach((L, i) => {
  const h = 16 + L.length * 22;
  o.push(badge(505, y2 + h / 2, 16, String(i + 1)));
  o.push(t(535, y2 + 22, L[0], { size: 17 }));
  L.slice(1).forEach((l, k) => o.push(t(535, y2 + 22 + (k + 1) * 22, l, { size: 17 })));
  y2 += h + 8;
});
o.push(box(25, 600, 850, 66, ['The open side of the symbol faces the larger value.', '≤ and ≥ include the end value; &lt; and > do not.'], { size: 18, weight: 700, fill: '#eef3f2' }));
export const figures = [{
  name: '01-symbols-and-method', after: '## Inequality symbols in words and context',
  svg: make('order2', 690, 'Ordering and inequality symbols', o),
  alt: 'Left: the symbols less than, more than, at most, at least, equals and not equals, with the words that match each. Right: a five-step method for ordering: convert every value to one form, write every decimal to the same number of places, put negatives first, compare digit by digit from the left, and write the list in the original forms. The open side of the symbol faces the larger value.',
  caption: 'Inequality symbols with their everyday words, and the five-step method for ordering fractions, decimals and percentages.',
}];
