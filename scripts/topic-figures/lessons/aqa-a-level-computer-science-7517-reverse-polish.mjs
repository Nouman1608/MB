// Evaluating 7 2 3 * + 4 - with a stack (revision notes 4.3.3). Stack states are produced by running the evaluation.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-reverse-polish';
export const keys = ['7 2 3 * + 4 -', '13'];

const tokens = ['7', '2', '3', '*', '+', '4', '-'];
const st = []; const log = [];
for (const k of tokens) {
  if (/\d/.test(k)) st.push(Number(k));
  else { const r = st.pop(), l = st.pop(); st.push(k === '*' ? l * r : k === '+' ? l + r : l - r); }
  log.push([k, st.join(', ')]);
}
assert.deepEqual(st, [9]);
// group the first three operand pushes as the notes do
const rows = [['Read', 'Stack after'], ['7, 2, 3', log[2][1]], ['*', log[3][1]], ['+', log[4][1]], ['4', log[5][1]], ['-', log[6][1]]];
assert.deepEqual(rows.slice(1).map((r) => r[1]), ['7, 2, 3', '7, 6', '13', '13, 4', '9']);

let b = ctext(W / 2, 120, 'Expression: 7 2 3 * + 4 -', { size: 24, weight: 700 });
b += ctext(W / 2, 152, 'Operand: push. Operator: pop two, apply, push the result.', { size: 17, fill: C.muted });
b += tbl(200, 176, [260, 240], rows, { size: 22, bold: (r, c) => c === 1 && r === rows.length - 1 }).svg;
b += ctext(W / 2, 480, 'Answer 9. The infix form is 7 + 2 × 3 − 4.', { size: 21, weight: 700, fill: C.tealDark });
b += ctext(W / 2, 512, 'The value popped first is the right operand: for 9 3 - the sum is 9 − 3 = 6.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-rpn-stack-evaluation',
  after: '### Worked example 1',
  svg: svg(W, 545, 'Evaluating Reverse Polish with a stack', b),
  alt: 'Evaluation of the Reverse Polish expression 7 2 3 * + 4 - with a stack. Reading 7, 2, 3 leaves the stack 7, 2, 3. The * gives 7, 6. The + gives 13. Reading 4 gives 13, 4. The - gives 9. The answer is 9 and the infix form is 7 + 2 times 3 minus 4.',
  caption: 'Stack contents while evaluating 7 2 3 * + 4 -: the answer is 9.',
}];
