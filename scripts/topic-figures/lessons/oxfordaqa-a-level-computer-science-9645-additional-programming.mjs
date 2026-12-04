// sum_digits(4821) calls down and returns up (notes: "Worked traces").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext } from '../_oxa-cs-helpers.mjs';
import { callStack } from '../_oxa-cs-b00.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-additional-programming';
const sd = (n) => (n < 10 ? n : (n % 10) + sd(Math.floor(n / 10)));
assert.equal(sd(4), 4); assert.equal(1 + 4 + 8 + 2, 15); assert.equal(sd(4821), 15);
assert.equal(8 + 4, 12); assert.equal(2 + 12, 14); assert.equal(1 + 14, 15);
const fr = [
  { call: 'sum_digits(4821)', wait: '1 + sum_digits(482)', ret: '1 + 14 = 15' },
  { call: 'sum_digits(482)', wait: '2 + sum_digits(48)', ret: '2 + 12 = 14' },
  { call: 'sum_digits(48)', wait: '8 + sum_digits(4)', ret: '8 + 4 = 12' },
  { call: 'sum_digits(4)', wait: 'base case', ret: '4' },
];
const s = callStack(fr);
let b = s.body;
b += t(70, 118, 'Key: green arrows = calls go down; rust arrows = returns come back up', { size: 16, weight: 700, fill: C.tealDark });
b += ctext(450, s.bottom + 40, 'Calls go down to the base case first; the returns happen on the way back up.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-sum-digits-4821',
  after: '## Part 2: Recursion',
  svg: svg(W, s.bottom + 70, 'Tracing sum_digits(4821)', b),
  alt: 'Four calls stacked. sum_digits(4821) waits for 1 plus sum_digits(482), which waits for 2 plus sum_digits(48), which waits for 8 plus sum_digits(4). sum_digits(4) is the base case and returns 4. Returns going back up: 8 plus 4 is 12, 2 plus 12 is 14, 1 plus 14 is 15.',
  caption: 'sum_digits(4821): the calls go down to the base case, which returns 4; the returns then give 12, 14 and finally 15.',
}];
