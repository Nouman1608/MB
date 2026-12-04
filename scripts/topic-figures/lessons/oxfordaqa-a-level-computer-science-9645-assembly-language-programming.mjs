// Bitwise operations and shifts on 182 (notes: "Bitwise and shifts").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, bitRow, ctext } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-assembly-language-programming';
const v = 182, bin = (n) => (n & 255).toString(2).padStart(8, '0');
assert.equal(bin(v), '10110110');
const rows = [
  ['Start value 182', '', bin(v), ''],
  ['AND Rd, Rn, #15', 'keep the low 4 bits', bin(v & 15), `= ${v & 15}`],
  ['ORR Rd, Rn, #8', 'set bit 3', bin(v | 8), ''],
  ['EOR Rd, Rn, #255', 'toggle bits', bin(v ^ 255), ''],
  ['MVN Rd, Rn', 'invert all bits', bin(~v), ''],
  ['LSR Rd, Rn, #4', 'divide by 2^4', bin(v >> 4), `= ${v >> 4}`],
  ['LSL Rd, Rn, #3', 'multiply by 2^3 (bits lost)', bin(v << 3), `= ${(v << 3) & 255}`],
];
assert.deepEqual(rows.map((r) => r[2]), ['10110110', '00000110', '10111110', '01001001', '01001001', '00001011', '10110000']);
let b = ctext(450, 130, '8-bit registers assumed', { size: 18, fill: C.muted });
rows.forEach((r, i) => {
  const y = 160 + i * 66;
  b += t(30, y + 20, r[0], { size: 18, weight: 700 });
  if (r[1]) b += t(30, y + 44, r[1], { size: 15, fill: C.muted });
  const br = bitRow(500, y, r[2], { cw: 38, h: 40, size: 19 });
  b += br;
  if (r[3]) b += t(500 + 8 * 38 + 14, y + 27, r[3], { size: 18, weight: 700 });
});
b += ctext(450, 160 + 7 * 66 + 24, 'Yellow cell = bit 1, white cell = bit 0. Bit 7 is on the left.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-bitwise-and-shifts',
  after: '## Bitwise operations and shifts',
  svg: svg(W, 160 + 7 * 66 + 50, 'Bitwise operations on 182', b),
  alt: 'The value 182 is 10110110. AND with 15 gives 00000110, which is 6. ORR with 8 gives 10111110. EOR with 255 gives 01001001. MVN gives 01001001. LSR by 4 gives 00001011, which is 11. LSL by 3 gives 10110000, which is 176, with bits lost.',
  caption: 'Bitwise instructions and shifts applied to 182 (10110110) in an 8-bit register.',
}];
