// Arithmetic operator examples from the revision notes (4.1.1.3 to 4.1.1.5). Results are recomputed.
import assert from 'node:assert/strict';
import { tableFig } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-programming';
export const keys = ['17 DIV 4', '17 MOD 4', 'TRUNC'];

assert.equal(17 / 4, 4.25); assert.equal(Math.floor(17 / 4), 4); assert.equal(17 % 4, 1); assert.equal(2 ** 5, 32);
assert.equal(Math.round(5.678 * 10) / 10, 5.7); assert.equal(Math.trunc(5.678 * 10) / 10, 5.6);
const rows = [
  ['Expression', 'Result', 'What it does'],
  ['17 / 4', '4.25', 'real/float division'],
  ['17 DIV 4', '4', 'integer division'],
  ['17 MOD 4', '1', 'remainder'],
  ['2 ^ 5', '32', 'exponentiation'],
  ['ROUND(5.678, 1)', '5.7', 'rounding'],
  ['TRUNC(5.678, 1)', '5.6', 'truncation (digits cut off)'],
];
export const figures = [{
  name: '01-operators-div-mod',
  after: '## The operators in practice',
  svg: tableFig('Arithmetic operators with 17 and 4', [270, 160, 410], rows, { size: 21, aligns: ['l', 'c', 'l'], bold: (r, c) => c === 1 && r > 0, foot: ['n MOD 2 = 0 tests for even; n MOD 10 is the last digit; n DIV 10 drops the last digit.'] }),
  alt: 'Table of operator examples. 17 / 4 is 4.25, real division. 17 DIV 4 is 4, integer division. 17 MOD 4 is 1, the remainder. 2 ^ 5 is 32, exponentiation. ROUND(5.678, 1) is 5.7, rounding. TRUNC(5.678, 1) is 5.6, truncation where digits are cut off.',
  caption: 'Division, integer division, remainder, exponentiation, rounding and truncation on worked values.',
}];
