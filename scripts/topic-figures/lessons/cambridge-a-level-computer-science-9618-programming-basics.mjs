// The "Quick conversion" example as a flowchart with the check values (revision notes, "Design to pseudocode").
import assert from 'node:assert/strict';
import { C, svg, t, panel, path } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-programming-basics';

const Discount = 0.05, Price = 12.0, Quantity = 3;
const Subtotal = Price * Quantity, ToPay = Subtotal * (1 - Discount);
assert.equal(Subtotal.toFixed(2), '36.00');
assert.equal(ToPay.toFixed(2), '34.20');

const cx = 340, bw = 340, bh = 50, gap = 28, y0 = 132;
const shapes = [
  ['term', 'START', ''],
  ['io', 'INPUT Price', 'Price = 12.00'],
  ['io', 'INPUT Quantity', 'Quantity = 3'],
  ['proc', 'Subtotal ← Price * Quantity', 'Subtotal = 12.00 × 3 = 36.00'],
  ['proc', 'ToPay ← Subtotal * (1 - Discount)', 'ToPay = 36.00 × 0.95 = 34.20'],
  ['io', 'OUTPUT "Amount to pay: ", ToPay', 'shows 34.20'],
  ['term', 'END', ''],
];
let body = '';
shapes.forEach(([kind, label, val], i) => {
  const y = y0 + i * (bh + gap);
  if (kind === 'term') body += `<rect x="${cx - bw / 2 + 60}" y="${y}" width="${bw - 120}" height="${bh}" rx="25" fill="${C.tealLight}" stroke="${C.ink}" stroke-width="3"/>`;
  if (kind === 'io') body += path(`M${cx - bw / 2 + 24} ${y} H${cx + bw / 2} L${cx + bw / 2 - 24} ${y + bh} H${cx - bw / 2} Z`, { fill: C.cream, stroke: C.ink });
  if (kind === 'proc') body += `<rect x="${cx - bw / 2}" y="${y}" width="${bw}" height="${bh}" fill="${C.teal}" stroke="${C.ink}" stroke-width="3"/>`;
  body += t(cx, y + bh / 2 + 6, label, { size: kind === 'proc' ? 16 : 17, weight: 700, anchor: 'middle' });
  if (val) body += t(cx + bw / 2 + 34, y + bh / 2 + 6, val, { size: 17, weight: 700, fill: C.tealDark });
  if (i < shapes.length - 1) body += arr(cx, y + bh + 2, cx, y + bh + gap - 2);
});
const ny = y0 + shapes.length * (bh + gap) + 6;
body += panel(60, ny, 780, 96, '#ffffff', C.panelEdge);
body += t(84, ny + 32, 'CONSTANT Discount = 0.05: the fixed 5% is a constant.', { size: 17 });
body += t(84, ny + 58, 'Quantity is an INTEGER because it counts whole items.', { size: 17 });
body += t(84, ny + 84, 'Parallelogram = INPUT or OUTPUT; rectangle = calculation; rounded = start or end.', { size: 15, fill: C.muted });

export const figures = [{
  name: '01-discount-flowchart',
  after: '## Worked example 1: from structured English to pseudocode',
  svg: svg(W, ny + 130, 'From design to pseudocode: price and discount', body),
  alt: 'A flowchart from START: INPUT Price (12.00), INPUT Quantity (3), Subtotal assigned Price times Quantity giving 36.00, ToPay assigned Subtotal times one minus Discount giving 36.00 times 0.95 which is 34.20, OUTPUT the amount to pay 34.20, then END. Discount is a constant of 0.05 and Quantity is an INTEGER.',
  caption: 'Price 12.00 and Quantity 3 give a subtotal of 36.00 and 36.00 × 0.95 = 34.20 to pay.',
}];
