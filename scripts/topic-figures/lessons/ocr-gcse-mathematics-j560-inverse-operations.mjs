// OCR GCSE Maths J560 1.04 Inverse operations: inverse pairs and undoing a flowchart in reverse order.
import { C, t, make, box, card } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-inverse-operations';
const o = [];
o.push(card(25, 125, 850, 215, 'The inverse pairs'));
const pairs = [['+ a', '− a'], ['× a', '÷ a'], ['x²', '√x'], ['x³', '∛x']];
pairs.forEach(([a, b], i) => {
  const x = 45 + i * 208;
  o.push(box(x, 190, 70, 56, [[a, { weight: 700 }]], { size: 23, fill: '#e6f1ef', edge: C.tealDark }));
  o.push(box(x + 90, 190, 70, 56, [[b, { weight: 700 }]], { size: 23, fill: '#f6e3d8', edge: C.rust }));
  o.push(t(x + 80, 227, '↔', { size: 26, weight: 700, anchor: 'middle' }));
});
o.push(t(450, 290, 'Square and square root are inverses for positive numbers.', { size: 17, anchor: 'middle', fill: C.muted }));
o.push(t(450, 320, 'Each operation is undone by the operation in its pair.', { size: 18, anchor: 'middle', weight: 700 }));
o.push(card(25, 360, 850, 235, '“I’m thinking of a number”: reverse the ORDER'));
// forward
o.push(t(40, 438, 'Forward', { size: 17, weight: 700, fill: C.tealDark }));
const fx = [150, 330, 510, 690];
o.push(box(fx[0] - 25, 410, 110, 44, ['number'], { size: 18, fill: '#ffffff' }), box(fx[1] - 30, 410, 120, 44, ['step 1'], { size: 18, fill: '#e6f1ef', edge: C.tealDark }), box(fx[2] - 30, 410, 120, 44, ['step 2'], { size: 18, fill: '#e6f1ef', edge: C.tealDark }), box(fx[3] - 5, 410, 110, 44, ['answer'], { size: 18, fill: '#ffffff' }));
for (let i = 0; i < 3; i++) o.push(arrow([fx[0] + 90, fx[1] + 94, fx[2] + 94][i], 432, [fx[1] - 36, fx[2] - 36, fx[3] - 12][i], 432, { w: 3, color: C.tealDark, marker: 'ahT' }));
// backward
o.push(t(40, 533, 'Reverse', { size: 17, weight: 700, fill: C.rust }));
o.push(box(fx[3] - 5, 505, 110, 44, ['answer'], { size: 18, fill: '#ffffff' }), box(fx[2] - 30, 505, 120, 44, ['undo step 2'], { size: 18, fill: '#f6e3d8', edge: C.rust }), box(fx[1] - 30, 505, 120, 44, ['undo step 1'], { size: 18, fill: '#f6e3d8', edge: C.rust }), box(fx[0] - 25, 505, 110, 44, ['number'], { size: 18, fill: '#ffffff' }));
for (let i = 0; i < 3; i++) o.push(arrow([fx[3] - 12, fx[2] - 34, fx[1] - 34][i], 527, [fx[2] + 96, fx[1] + 96, fx[0] + 91][i], 527, { w: 3, color: C.rust, marker: 'ahR' }));
export const figures = [{
  name: '01-inverse-pairs', after: '## Number puzzles: undo in reverse order',
  svg: make('inv', 625, 'Inverse operations', o),
  alt: 'Inverse pairs: plus a and minus a; times a and divide by a; x squared and square root of x; x cubed and cube root of x. Below, a forward flowchart from number through step 1 and step 2 to the answer, and the reverse flowchart from the answer through undo step 2 and undo step 1 back to the number: reverse the order and replace each step with its inverse.',
  caption: 'Each operation has an inverse. To undo a number puzzle, reverse the order of the steps and replace each with its inverse.',
}];
