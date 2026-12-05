// Worked simplification from the revision notes (4.6.5): ¬(A ∨ B) ∨ (¬A ∧ B) = ¬A. Checked by truth table.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, arr, W, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-boolean-algebra';
export const keys = ['¬(A ∨ B) ∨ (¬A ∧ B)', 'De Morgan', 'Complement', 'Identity'];

for (const A of [0, 1]) for (const B of [0, 1]) {
  const f0 = Boolean(!(A || B) || (!A && B));
  const f1 = Boolean((!A && !B) || (!A && B));
  const f2 = Boolean(!A && (!B || B));
  const f3 = Boolean(!A && 1);
  assert.ok(f0 === f1 && f1 === f2 && f2 === f3 && f3 === !A);
}
const steps = [
  ['Start', '¬(A ∨ B) ∨ (¬A ∧ B)'],
  ['1. De Morgan', '(¬A ∧ ¬B) ∨ (¬A ∧ B)'],
  ['2. Factorise ¬A', '¬A ∧ (¬B ∨ B)'],
  ['3. Complement', '¬A ∧ 1'],
  ['4. Identity', '¬A'],
];
let b = '';
const x = 80, w = 330, bx = 450, bw = 380, rh = 92, y0 = 120;
steps.forEach(([law, ex], i) => {
  const y = y0 + i * rh;
  b += t(bx - 30, y + 33, law, { size: 20, weight: 700, anchor: 'end', fill: i === 0 ? C.muted : C.tealDark });
  b += cell(bx, y, bw, 52, ex, { size: 25, weight: 700, rx: 10, fill: i === 4 ? C.cream : '#ffffff', edge: i === 4 ? C.olive : C.ink });
  if (i < 4) b += arr(bx + bw / 2, y + 54, bx + bw / 2, y + rh - 4, { w: 3 });
});
b += ctext(W / 2, y0 + 5 * rh + 14, 'Name the law beside every line of working', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-simplification-worked-check',
  after: '## Worked example 3: De Morgan then simplify',
  svg: svg(W, y0 + 5 * rh + 50, 'Simplifying ¬(A ∨ B) ∨ (¬A ∧ B)', b),
  alt: 'Four steps simplify NOT (A OR B) OR (NOT A AND B). Step 1, De Morgan: (NOT A AND NOT B) OR (NOT A AND B). Step 2, factorise NOT A: NOT A AND (NOT B OR B). Step 3, complement: NOT A AND 1. Step 4, identity: NOT A.',
  caption: 'Simplifying ¬(A ∨ B) ∨ (¬A ∧ B) to ¬A, with the law named at each step.',
}];
