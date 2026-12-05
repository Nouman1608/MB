// Two's complement of -92 in 8 bits (notes: "Two's complement").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, bitRow, ctext, arr, cell } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-binary-number-system';
const b8 = (n) => (n & 255).toString(2).padStart(8, '0');
const pos = b8(92), inv = b8(~92), neg = b8(-92);
assert.equal(pos, '01011100'); assert.equal(inv, '10100011'); assert.equal(neg, '10100100');
assert.equal(-128 + 32 + 4, -92);
const X0 = 330, CW = 46;
let b = '';
const pv = [-128, 64, 32, 16, 8, 4, 2, 1];
pv.forEach((p, i) => { b += cell(X0 + i * CW, 112, CW, 32, String(p), { size: 14, weight: 700, fill: i === 0 ? C.rust : C.ink, edge: C.ink, color: '#ffffff', rx: 0 }); });
b += t(X0 - 20, 134, 'Place value', { size: 16, weight: 700, fill: C.muted, anchor: 'end' });
const rows = [['Positive value 92', pos], ['Invert all bits', inv], ['Add 1', neg]];
rows.forEach(([l, bits], i) => {
  const y = 190 + i * 110;
  b += t(X0 - 20, y + 30, l, { size: 18, weight: 700, anchor: 'end' });
  b += bitRow(X0, y, bits, { cw: CW, h: 44, size: 20 });
  if (i) b += arr(X0 + 4 * CW, y - 62, X0 + 4 * CW, y - 6, { color: C.rust, marker: 'ahR' });
});
b += ctext(450, 540, 'Check: 10100100 = -128 + 32 + 4 = -92', { size: 19, weight: 700 });
b += ctext(450, 572, 'Yellow cell = bit 1, white cell = bit 0. The top bit has place value -128.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-twos-complement-minus-92',
  after: '## 3.5.3.3 Signed binary using two\'s complement',
  svg: svg(W, 610, "Two's complement: writing -92 in 8 bits", b),
  alt: 'Place values from minus 128 to 1. Positive 92 is 01011100. Inverting all bits gives 10100011. Adding 1 gives 10100100, which is minus 128 plus 32 plus 4, equal to minus 92.',
  caption: "Writing -92 in 8-bit two's complement: 92 is 01011100, invert to 10100011, add 1 to get 10100100.",
}];
