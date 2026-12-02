// SumDigits(352) winding and unwinding (revision notes, "Quick examples").
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-recursion';

// recompute: SumDigits(n) = (n MOD 10) + SumDigits(n DIV 10), base case a single digit
const sumDigits = (n) => (n < 10 ? n : (n % 10) + sumDigits(Math.floor(n / 10)));
assert.equal(sumDigits(352), 10);
assert.equal(sumDigits(35), 8);
assert.equal(sumDigits(3), 3);

const frames = [
  ['SumDigits(352)', '2 + SumDigits(35)', 'returns 3 + 5 + 2 = 10'],
  ['SumDigits(35)', '5 + SumDigits(3)', 'returns 3 + 5 = 8'],
  ['SumDigits(3)', 'base case: 3', 'returns 3'],
];
let body = '';
frames.forEach(([a, b, r], i) => {
  const y = 170 + i * 124;
  body += cell(250, y, 340, 90, [a, b], { size: 20, weight: 700, fill: i === 2 ? C.cream : C.tealLight, edge: i === 2 ? C.olive : C.tealDark, sw: 3 });
  body += t(612, y + 52, r, { size: 17, weight: 700, fill: C.rust });
  body += t(232, y + 52, `call ${i + 1}`, { size: 17, weight: 700, fill: C.muted, anchor: 'end' });
});
// winding arrows between frames
[0, 1].forEach((i) => {
  const y = 170 + i * 124 + 92;
  body += arr(330, y, 330, y + 30, { color: C.tealDark, marker: 'ahT' });
  body += arr(520, y + 30, 520, y, { color: C.rust, marker: 'ahR' });
});
body += t(340, 158, 'winding: calls go deeper', { size: 16, weight: 700, fill: C.tealDark });
body += ctext(450, 548, 'Unwinding: each call completes with the value returned to it, deepest first.', { size: 17, fill: C.muted });
body += ctext(450, 576, 'Any instruction after the recursive call runs during unwinding.', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-sumdigits-winding-unwinding',
  after: '## Worked example 1: tracing a function as it winds and unwinds',
  svg: svg(W, 616, 'Tracing SumDigits(352)', body),
  alt: 'Three calls. SumDigits(352) is 2 plus SumDigits(35). SumDigits(35) is 5 plus SumDigits(3). SumDigits(3) is the base case and returns 3. Winding goes down through the calls; unwinding returns 3, then 3 plus 5 equals 8, then 3 plus 5 plus 2 equals 10.',
  caption: 'SumDigits(352) winds down to the base case SumDigits(3) = 3, then unwinds to give 3 + 5 + 2 = 10.',
}];
