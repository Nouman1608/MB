// Cambridge O Level Mathematics 4024 the four operations: brackets change 2 + 3 × 4 + 5 (values 19, 25, 29, 45 from the notes table).
import { assert, C, svg, panel, t, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-the-four-operations';
export const notesAfter = '## Order of operations';
export const needles = ['2 + 3 × 4 + 5'];

const cases = [
  { e: '2 + 3 × 4 + 5', w: '2 + 12 + 5', v: 19, val: 2 + 3 * 4 + 5, col: C.ink },
  { e: '(2 + 3) × 4 + 5', w: '5 × 4 + 5 = 20 + 5', v: 25, val: (2 + 3) * 4 + 5, col: C.blue },
  { e: '2 + 3 × (4 + 5)', w: '2 + 3 × 9 = 2 + 27', v: 29, val: 2 + 3 * (4 + 5), col: C.rust },
  { e: '(2 + 3) × (4 + 5)', w: '5 × 9', v: 45, val: (2 + 3) * (4 + 5), col: C.tealDark },
];
cases.forEach((c) => assert.equal(c.val, c.v));
const o = [];
const pos = [[60, 170], [470, 170], [60, 370], [470, 370]];
cases.forEach((c, i) => {
  const [x, y] = pos[i];
  o.push(panel(x, y, 370, 170));
  o.push(t(x + 28, y + 50, c.e, { size: 26, weight: 700, fill: c.col }));
  o.push(t(x + 28, y + 90, 'working: ' + c.w, { size: 18, fill: C.muted }));
  o.push(t(x + 28, y + 140, '= ' + c.v, { size: 40, weight: 700, fill: c.col }));
});
o.push(t(450, 585, 'Same numbers and signs, four different answers: brackets are done first.', { size: 19, anchor: 'middle', fill: C.ink }));
export const figures = [fig('01-brackets-change-the-value', '### Brackets change the value',
  svg(W, 620, 'Brackets change the value', o.join('\n'), 'Effect of brackets on 2 + 3 × 4 + 5'),
  'Four cards showing the same numbers with brackets in different places: 2 + 3 × 4 + 5 equals 19, (2 + 3) × 4 + 5 equals 25, 2 + 3 × (4 + 5) equals 29, and (2 + 3) × (4 + 5) equals 45.',
  'Brackets change the value of 2 + 3 × 4 + 5: no brackets gives 19, (2 + 3) × 4 + 5 gives 25, 2 + 3 × (4 + 5) gives 29 and (2 + 3) × (4 + 5) gives 45.')];
