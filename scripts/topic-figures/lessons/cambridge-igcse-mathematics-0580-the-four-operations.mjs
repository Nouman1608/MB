// Cambridge IGCSE Mathematics 0580 the four operations: the notes' order-of-operations table.
import { C, S, fig, t, box, ck, near, line } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-the-four-operations';
export const needles = ['20 − 8 ÷ 4', '18 ÷ 3 × 2', '4 × 3²'];
ck(20 - 8 / 4, 18); ck((20 - 8) / 4, 3);
ck(18 / 3 * 2, 12); ck(18 / (3 * 2), 3);
ck(15 - 6 + 4, 13); ck(15 - (6 + 4), 5);
ck(4 * 3 ** 2, 36); ck((4 * 3) ** 2, 144);
const rows = [
  ['20 − 8 ÷ 4', '20 − 2 = 18', '3'],
  ['18 ÷ 3 × 2', '6 × 2 = 12', '3'],
  ['15 − 6 + 4', '9 + 4 = 13', '5'],
  ['4 × 3²', '4 × 9 = 36', '144'],
];
const o = [];
const xs = [170, 480, 770];
['Calculation', 'Correct working', 'Common wrong answer'].forEach((h, i) => o.push(t(xs[i], 128, h, { size: 19, weight: 700, anchor: 'middle', fill: i === 2 ? C.rust : C.tealDark })));
rows.forEach((r, i) => {
  const y = 190 + i * 76;
  o.push(box(xs[0], y, 240, 56, [r[0]], { size: 24, fill: C.cream, edge: C.olive }));
  o.push(box(xs[1], y, 290, 56, [r[1]], { size: 24, fill: C.tealLight, edge: C.tealDark }));
  o.push(box(xs[2], y, 190, 56, [r[2]], { size: 24, fill: '#ffffff', edge: C.rust, color: C.rust }));
});
o.push(t(450, 490, 'Multiply and divide left to right, then add and subtract left to right.', { size: 18, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-order-of-operations', '## Order of operations',
  S(520, 'Order of operations', o.join('\n')),
  'A table of four calculations with correct working and the common wrong answer: 20 − 8 ÷ 4 is 20 − 2 = 18, not 3; 18 ÷ 3 × 2 is 6 × 2 = 12, not 3; 15 − 6 + 4 is 9 + 4 = 13, not 5; 4 × 3² is 4 × 9 = 36, not 144.',
  'Order of operations: 20 − 8 ÷ 4 = 18, 18 ÷ 3 × 2 = 12, 15 − 6 + 4 = 13, 4 × 3² = 36.')];
