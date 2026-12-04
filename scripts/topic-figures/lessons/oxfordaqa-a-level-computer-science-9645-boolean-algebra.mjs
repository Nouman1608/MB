// De Morgan's laws proved by truth table (notes: "De Morgan's laws", "Proof by truth table").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, ctext } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-boolean-algebra';
const rows = [];
for (const A of [0, 1]) for (const B of [0, 1]) {
  const nor = +!(A | B), nandR = +!(A & B);
  const l1 = nor, r1 = (1 - A) & (1 - B);
  const l2 = nandR, r2 = (1 - A) | (1 - B);
  assert.equal(l1, r1); assert.equal(l2, r2);
  rows.push([A, B, A | B, l1, r1, A & B, l2, r2].map(String));
}
const head = ['A', 'B', 'A + B', 'NOT(A + B)', 'NOT A . NOT B', 'A . B', 'NOT(A . B)', 'NOT A + NOT B'];
const cols = [60, 60, 100, 120, 150, 90, 120, 150];
const total = cols.reduce((a, b) => a + b, 0);
const x0 = (W - total) / 2;
const fills = (r, c) => (c === 3 || c === 4 ? '#dce9e7' : c === 6 || c === 7 ? '#f2e7b8' : '#ffffff');
let b = table(x0, 130, cols, [head, ...rows], { rh: 50, size: 17, fills });
b += ctext(450, 130 + 5 * 50 + 44, "Teal columns match in every row: NOT(A + B) = NOT A . NOT B", { size: 18, weight: 700, fill: C.tealDark });
b += ctext(450, 130 + 5 * 50 + 76, "Yellow columns match in every row: NOT(A . B) = NOT A + NOT B", { size: 18, weight: 700, fill: C.olive });
b += ctext(450, 130 + 5 * 50 + 118, 'Break the bar, change the operator.   Here . means AND, + means OR.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-de-morgan-truth-table',
  after: "## De Morgan's laws",
  svg: svg(W, 130 + 5 * 50 + 150, "De Morgan's laws by truth table", b),
  alt: 'A truth table for A and B. NOT(A + B) is 1, 0, 0, 0 and NOT A AND NOT B is 1, 0, 0, 0 in the same rows. NOT(A AND B) is 1, 1, 1, 0 and NOT A OR NOT B is 1, 1, 1, 0 in the same rows. So the laws hold.',
  caption: "De Morgan's laws checked row by row: NOT(A + B) = NOT A . NOT B and NOT(A . B) = NOT A + NOT B.",
}];
