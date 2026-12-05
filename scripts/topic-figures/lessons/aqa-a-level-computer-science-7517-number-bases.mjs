// Decimal to hex by repeated division (1000 -> 3E8) and binary to hex by grouping (10101101 -> AD), from the revision notes (4.5.2). Computed.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, arr, W, tbl, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-number-bases';
export const keys = ['3E8', '1000', 'AD'];

const HEX = '0123456789ABCDEF';
let n = 1000; const steps = [];
while (n > 0) { steps.push([n, Math.floor(n / 16), n % 16]); n = Math.floor(n / 16); }
assert.deepEqual(steps, [[1000, 62, 8], [62, 3, 14], [3, 0, 3]]);
const hex = steps.map((s) => HEX[s[2]]).reverse().join('');
assert.equal(hex, '3E8');
const bin = (173).toString(2); assert.equal(bin, '10101101');
const g = [bin.slice(0, 4), bin.slice(4)]; const gh = g.map((x) => HEX[parseInt(x, 2)]).join('');
assert.equal(gh, 'AD');

let b = panel(30, 108, 840, 290);
b += t(60, 146, '1000 (decimal) to hexadecimal: divide by 16, read remainders bottom to top', { size: 19, weight: 700 });
const rows = [['Division', 'Quotient', 'Remainder', 'Hex digit'], ...steps.map(([a, q, r]) => [`${a} ÷ 16`, String(q), String(r), HEX[r]])];
b += tbl(90, 170, [190, 140, 140, 140], rows, { size: 20, bold: (r, c) => c === 3 && r > 0 }).svg;
b += arr(745, 330, 745, 232, { color: C.rust, w: 4, marker: 'ahR' });
b += ctext(790, 276, ['read', 'upwards'], { size: 17, fill: C.rust, weight: 700 });
b += ctext(450, 376, '3E8 in hexadecimal', { size: 26, weight: 700, fill: C.tealDark });
b += panel(30, 420, 840, 214);
b += t(60, 438, 'Binary to hexadecimal: group the bits in fours from the right', { size: 19, weight: 700 });
bin.split('').forEach((c, i) => { b += cell(210 + i * 50 + (i >= 4 ? 30 : 0), 462, 50, 46, c, { size: 22, weight: 700, rx: 0, sw: 2, fill: i < 4 ? C.cream : '#d6dff0' }); });
b += ctext(210 + 100, 540, g[0], { size: 18, fill: C.muted });
b += ctext(210 + 4 * 50 + 30 + 100, 540, g[1], { size: 18, fill: C.muted });
b += ctext(210 + 100, 572, 'A', { size: 24, weight: 700, fill: C.tealDark });
b += ctext(210 + 4 * 50 + 30 + 100, 572, 'D', { size: 24, weight: 700, fill: C.tealDark });
b += ctext(450, 608, '10101101 (binary) = AD (hex)', { size: 20, weight: 700 });
export const figures = [{
  name: '01-decimal-hex-binary-hex',
  after: '## Converting decimal to hexadecimal',
  svg: svg(W, 660, 'Converting to hexadecimal', b),
  alt: 'Two conversions. 1000 in decimal divided by 16 gives quotient 62 remainder 8; 62 divided by 16 gives quotient 3 remainder 14, which is E; 3 divided by 16 gives quotient 0 remainder 3. Reading the remainders upwards gives 3E8 in hexadecimal. Second: the binary number 10101101 grouped in fours from the right gives 1010 and 1101, which are A and D, so AD in hexadecimal.',
  caption: '1000 in decimal is 3E8 in hexadecimal by repeated division; 10101101 in binary is AD by grouping in fours.',
}];
