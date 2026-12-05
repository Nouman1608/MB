// 77: division by 2, then to 8-bit binary and hex (notes: "Worked reminders").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr, table, bitRow } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-number-bases';

// recompute
const steps = [];
for (let n = 77; n > 0; n = Math.floor(n / 2)) steps.push([n, Math.floor(n / 2), n % 2]);
const bits = steps.map((s) => s[2]).reverse().join('');
assert.equal(bits, '1001101');
assert.equal(bits.padStart(8, '0'), '01001101');
assert.equal(parseInt(bits, 2), 77);
assert.equal((77).toString(16).toUpperCase(), '4D');
assert.equal(parseInt('0100', 2), 4); assert.equal(parseInt('1101', 2), 13);

let b = '';
b += t(40, 124, 'Divide by 2 and note the remainder', { size: 19, weight: 700, fill: C.tealDark });
const rows = [['Division', 'Remainder'], ...steps.map(([n, q, r]) => [`${n} ÷ 2 = ${q}`, String(r)])];
b += table(40, 142, [200, 110], rows, { rh: 40, size: 19 });
// reading upwards arrow along the right of the table
b += arr(380, 142 + 8 * 40 - 20, 380, 180, { color: C.rust, marker: 'ahR', w: 4 });
b += t(396, 300, 'read', { size: 17, weight: 700, fill: C.rust }) + t(396, 322, 'upwards', { size: 17, weight: 700, fill: C.rust });
const xr = 520;
b += t(xr, 160, 'Remainders upwards (shaded cell = 1)', { size: 18, weight: 700 });
b += bitRow(xr, 176, bits, { cw: 38, h: 40, size: 20 });
b += t(xr, 262, 'Pad to 8 bits', { size: 18, weight: 700 });
b += bitRow(xr, 278, '01001101', { cw: 38, h: 40, size: 20 });
b += t(xr, 364, 'Group into fours', { size: 18, weight: 700 });
b += cell(xr, 380, 152, 40, '0100', { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark }) + cell(xr + 160, 380, 152, 40, '1101', { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark });
b += cell(xr, 436, 152, 40, '4', { size: 22, weight: 700, fill: C.cream, edge: C.olive }) + cell(xr + 160, 436, 152, 40, 'D (13)', { size: 22, weight: 700, fill: C.cream, edge: C.olive });
b += ctext(450, 516, '77 = 01001101 = 4D. Check: 64 + 8 + 4 + 1 = 77.', { size: 19, weight: 700, fill: C.tealDark });

export const figures = [{
  name: '01-77-binary-and-hex',
  after: '## Decimal to binary',
  svg: svg(W, 548, 'Converting 77: division by 2, binary and hex', b),
  alt: 'Dividing 77 by 2 repeatedly gives remainders 1, 0, 1, 1, 0, 0, 1 from the top down. Read upwards they give 1001101, padded to 8 bits as 01001101. Grouped in fours this is 0100 and 1101, which are hex 4 and D, so 77 is 4D. Check: 64 + 8 + 4 + 1 = 77.',
  caption: 'Converting 77 to binary by repeated division by 2, then to hex by grouping into fours: 01001101 = 4D.',
}];
