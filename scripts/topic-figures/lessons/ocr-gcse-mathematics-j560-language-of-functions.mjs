// OCR GCSE Maths J560 5.01 Language of functions: expression to machine, inverse and composite.
import { C, t, make, box, card } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-language-of-functions';
const o = [];
function machine(y, head, steps, col, fill) {
  const g = [t(40, y - 14, head, { size: 24, weight: 700, fill: col })];
  const x = [40, 270, 500, 730];
  g.push(box(x[0], y, 120, 60, ['input x'], { size: 19, fill: '#ffffff' }));
  g.push(box(x[1], y, 130, 60, [[steps[0], { weight: 700 }]], { size: 22, fill, edge: col }));
  g.push(box(x[2], y, 130, 60, [[steps[1], { weight: 700 }]], { size: 22, fill, edge: col }));
  g.push(box(x[3], y, 130, 60, ['output y'], { size: 19, fill: '#ffffff' }));
  [[160, x[1] - 8], [x[1] + 130, x[2] - 8], [x[2] + 130, x[3] - 8]].forEach(([a, b]) => g.push(arrow(a + 6, y + 30, b, y + 30, { w: 3.5, color: col, marker: col === C.tealDark ? 'ahT' : 'ahR' })));
  return g.join('');
}
o.push(machine(175, 'y = ax + b', ['× a', '+ b'], C.tealDark, '#e6f1ef'));
o.push(machine(305, 'y = a(x + b)', ['+ b', '× a'], C.rust, '#f6e3d8'));
o.push(t(450, 392, 'The order of operations decides the order of the boxes:', { size: 18, anchor: 'middle', fill: C.muted }), t(450, 416, 'brackets, powers, × and ÷, + and −.', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(box(30, 435, 410, 110, [['Inverse (Higher tier only)', { weight: 700 }], 'undo each box,', 'in the opposite order'], { size: 19, fill: '#ffffff' }));
o.push(box(460, 435, 410, 110, [['Composite (Higher tier only)', { weight: 700 }], '“A then B”: put the whole expression', 'for A wherever x appears in B'], { size: 19, fill: '#ffffff' }));
export const figures = [{
  name: '01-function-machines', after: '## Functions as inputs and outputs',
  svg: make('fn', 580, 'Functions as machines', o),
  alt: 'Two function machines. y equals a x plus b is input x, times a, plus b, output y. y equals a times the bracket x plus b is input x, plus b, times a, output y. The order of operations decides the order of the boxes. For Higher tier, an inverse undoes each box in the opposite order, and a composite function A then B puts the whole expression for A wherever x appears in B.',
  caption: 'The order of operations decides the order of the boxes. Higher tier: an inverse reverses the boxes; a composite puts one function inside the next.',
}];
