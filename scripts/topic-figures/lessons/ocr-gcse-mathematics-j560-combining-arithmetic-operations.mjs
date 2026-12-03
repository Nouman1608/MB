// OCR GCSE Maths J560 1.03 Combining arithmetic operations: the order of operations.
import { C, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow, badge } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-combining-arithmetic-operations';
const rows = [
  ['Brackets', 'innermost first; includes fraction bars and root signs', '#e6f1ef'],
  ['Powers, roots, reciprocals', '', '#dce9e7'],
  ['× and ÷', 'equal priority: work left to right', '#f2e7b8'],
  ['+ and −', 'equal priority: work left to right', '#efdfa8'],
];
const o = [];
rows.forEach(([a, b, fill], i) => {
  const y = 130 + i * 96;
  o.push(box(110, y, 680, 80, b ? [[a, { weight: 700, size: 24 }], [b, { size: 18, fill: C.muted }]] : [[a, { weight: 700, size: 24 }]], { fill, edge: C.panelEdge, size: 20 }));
  o.push(badge(70, y + 40, 24, String(i + 1)));
  if (i < 3) o.push(arrow(450, y + 82, 450, y + 94, { w: 3 }));
});
o.push(box(110, 520, 680, 56, ['Inside any bracket, the whole order starts again.'], { size: 21, weight: 700, fill: '#eef3f2', edge: C.tealDark }));
export const figures = [{
  name: '01-order-of-operations', after: '## Nested brackets',
  svg: make('order', 610, 'The order of operations', o, 'Highest priority first'),
  alt: 'A list in priority order: 1 brackets, innermost first, including fraction bars and root signs; 2 powers, roots and reciprocals; 3 multiplication and division, equal priority, left to right; 4 addition and subtraction, equal priority, left to right. Inside any bracket the whole order starts again.',
  caption: 'Brackets first, then powers and roots, then × and ÷, then + and −. Equal-priority operations go left to right.',
}];
