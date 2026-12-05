// Digit sum of 4729 hand trace (revision notes 4.4.1). Values are produced by running the loop.
import assert from 'node:assert/strict';
import { tableFig } from '../aqa-a-cs-helpers.mjs';
export const slug = 'aqa-a-level-computer-science-7517-abstraction-and-automation';
export const keys = ['4729', '472', '22'];
let n = 4729, total = 0; const rows = [['n at the start of the pass', 'Digit added', 'Total after the pass']];
const ns = [];
while (n > 0) { const d = n % 10; total += d; rows.push([String(n), String(d), String(total)]); ns.push(n); n = Math.floor(n / 10); }
assert.deepEqual(ns, [4729, 472, 47, 4]); assert.equal(total, 22);
rows.push(['0', '', 'loop ends']);
export const figures = [{
  name: '01-digit-sum-trace',
  after: '### Worked example: hand-tracing',
  svg: tableFig('Hand-tracing the digit sum of 4729', [250, 200, 250], rows, { size: 20, bold: (r) => r === rows.length - 1, foot: ['The loop ends because n shrinks by a factor of ten each time, so it must reach 0. The total is 22.'] }),
  alt: 'Trace table for the digit sum of 4729. n is 4729 and the digit added is 9, total 9; n is 472, digit 2, total 11; n is 47, digit 7, total 18; n is 4, digit 4, total 22; then n is 0 and the loop ends with a total of 22.',
  caption: 'Digit sum of 4729: n takes the values 4729, 472, 47, 4, 0 and the total is 22.',
}];
