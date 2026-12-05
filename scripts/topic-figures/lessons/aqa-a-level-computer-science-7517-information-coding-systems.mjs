// Check digit worked example from the revision notes (4.5.5): code 2784, weights 5, 4, 3, 2, modulus 11.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-information-coding-systems';
export const keys = ['2784', '70', '27847'];

const digits = [2, 7, 8, 4], weights = [5, 4, 3, 2];
const prods = digits.map((d, i) => d * weights[i]);
const total = prods.reduce((a, c) => a + c, 0);
assert.deepEqual(prods, [10, 28, 24, 8]); assert.equal(total, 70);
const rem = total % 11; assert.equal(rem, 4);
const check = 11 - rem; assert.equal(check, 7);
assert.equal((total + check * 1) % 11, 0); assert.equal(total + check, 77);

const rows = [['Digit', ...digits.map(String), 'Total']];
rows.push(['Weight', ...weights.map(String), '']);
rows.push(['Digit × weight', ...prods.map(String), String(total)]);
let b = tbl(90, 120, [190, 90, 90, 90, 90, 130], rows, { size: 22, bold: (r, c) => c === 5 || r === 0 }).svg;
b += panel(90, 300, 720, 200);
b += ctext(450, 345, `Total ${total}: ${total} mod 11 = ${rem}`, { size: 24, weight: 700 });
b += ctext(450, 390, `Check digit = 11 − ${rem} = ${check}`, { size: 24, weight: 700, fill: C.rust });
b += ctext(450, 440, 'Full code: 27847', { size: 22, weight: 700, fill: C.tealDark });
b += ctext(450, 476, 'With weight 1 on the check digit the total is 77, a multiple of 11', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-check-digit-2784',
  after: '### Check digits',
  svg: svg(W, 540, 'Check digit for 2784', b),
  alt: 'Check digit calculation for the code 2784 with weights 5, 4, 3, 2 and modulus 11. The products are 10, 28, 24 and 8, total 70. 70 mod 11 is 4, so the check digit is 11 minus 4, which is 7. The full code is 27847; with weight 1 on the check digit the total is 77, a multiple of 11.',
  caption: 'Check digit for 2784: 10 + 28 + 24 + 8 = 70, 70 mod 11 = 4, check digit 11 − 4 = 7.',
}];
