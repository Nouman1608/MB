// OCR GCSE Maths J560 1.01 Calculations with integers: sign rules for + - and x /.
import { C, t, make, box, card } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-calculations-with-integers';
const o = [];
o.push(card(30, 125, 420, 350, 'Adding and subtracting'));
const rows = [['+ (+a)', '+ a', 'right'], ['+ (−a)', '− a', 'left'], ['− (+a)', '− a', 'left'], ['− (−a)', '+ a', 'right']];
rows.forEach(([a, b, dir], i) => {
  const y = 215 + i * 62;
  o.push(t(60, y, a, { size: 26, weight: 700 }), t(170, y, '→', { size: 26 }), t(215, y, b, { size: 26, weight: 700, fill: C.tealDark }));
  if (dir === 'right') o.push(arrow(310, y - 8, 410, y - 8, { color: C.tealDark, w: 5, marker: 'ahT' }), t(360, y + 22, 'move right', { size: 16, anchor: 'middle', fill: C.muted }));
  else o.push(arrow(410, y - 8, 310, y - 8, { color: C.rust, w: 5, marker: 'ahR' }), t(360, y + 22, 'move left', { size: 16, anchor: 'middle', fill: C.muted }));
});
o.push(t(240, 460, 'Rewrite each pair of signs first.', { size: 17, anchor: 'middle', fill: C.muted }));
o.push(card(470, 125, 400, 350, 'Multiplying and dividing'));
o.push(box(495, 190, 350, 70, ['same signs  →  positive'], { size: 23, weight: 700, fill: '#e6f1ef', edge: C.tealDark }));
o.push(box(495, 275, 350, 70, ['different signs  →  negative'], { size: 23, weight: 700, fill: '#f6e3d8', edge: C.rust }));
o.push(t(670, 385, 'Several factors: count the negatives', { size: 19, weight: 700, anchor: 'middle' }));
o.push(t(670, 418, 'even number  →  +', { size: 21, anchor: 'middle', fill: C.tealDark, weight: 700 }));
o.push(t(670, 450, 'odd number  →  −', { size: 21, anchor: 'middle', fill: C.rust, weight: 700 }));
o.push(box(30, 495, 840, 56, ['Settle the sign first, then work with the sizes only.'], { size: 20, weight: 700, fill: '#eef3f2' }));
export const figures = [{
  name: '01-sign-rules', after: '## Adding and subtracting directed numbers',
  svg: make('signs', 580, 'Sign rules for integers', o),
  alt: 'Two panels. Adding and subtracting: plus plus a and minus minus a mean move right; plus minus a and minus plus a mean move left. Multiplying and dividing: same signs give a positive, different signs give a negative; with several factors an even number of negatives gives a positive and an odd number a negative.',
  caption: 'Rewrite each pair of signs, then move along the number line. For × and ÷, same signs give a positive and different signs a negative.',
}];
