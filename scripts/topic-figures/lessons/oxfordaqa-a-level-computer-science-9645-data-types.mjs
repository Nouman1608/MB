// Python conversion results (notes: "Worked reminder: converting types").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-data-types';
assert.equal(7 / 2, 3.5); assert.equal(Math.floor(7 / 2), 3); assert.equal(7 % 2, 1); assert.equal(Math.trunc(3.99), 3);
assert.equal(0.1 + 0.2, 0.30000000000000004);
assert.equal('9' < '12', false); assert.equal(9 < 12, true); assert.equal(Number('4') + Number('2'), 6);
const rows = [
  ['Expression', 'Result', 'Type of result'],
  ['7 / 2', '3.5', 'float'],
  ['7 // 2', '3', 'integer'],
  ['7 % 2', '1', 'integer'],
  ['int(3.99)', '3', 'integer'],
  ['"4" + "2"', '"42"', 'string'],
  ['int("4") + int("2")', '6', 'integer'],
  ['"Score: " + str(42)', '"Score: 42"', 'string'],
  ['0.1 + 0.2', '0.30000000000000004', 'float'],
  ['"9" < "12"', 'False', 'Boolean'],
  ['int("9") < int("12")', 'True', 'Boolean'],
];
let b = table(70, 120, [300, 290, 170], rows, { rh: 44, size: 20, aligns: ['l', 'l', 'c'] });
b += ctext(450, 120 + 11 * 44 + 40, 'int("forty") and int("3.7") both raise a ValueError.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-python-conversions',
  after: '## Worked example 2: string plus integer',
  svg: svg(W, 120 + 11 * 44 + 76, 'Python expressions and their results', b),
  alt: 'Table of ten Python expressions, their results and result types: 7 / 2 is 3.5 float; 7 // 2 is 3 integer; 7 % 2 is 1 integer; int(3.99) is 3; "4" + "2" is "42" string; int("4") + int("2") is 6; "Score: " + str(42) is "Score: 42"; 0.1 + 0.2 is 0.30000000000000004 float; "9" < "12" is False; int("9") < int("12") is True.',
  caption: 'Recomputed Python results and the type of each: division gives a float, DIV and MOD give integers, and comparing strings differs from comparing integers.',
}];
