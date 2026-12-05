// "Hi5" in 7-bit ASCII and in UTF-8 (notes: "Encoding example").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, bitRow, ctext, cell } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-representing-characters';
const chars = [['H', 72], ['i', 105], ['5', 53]];
const a7 = chars.map(([c, n]) => { assert.equal(c.charCodeAt(0), n); return n.toString(2).padStart(7, '0'); });
assert.deepEqual(a7, ['1001000', '1101001', '0110101']);
const u8 = chars.map(([, n]) => n.toString(2).padStart(8, '0'));
assert.deepEqual(u8, ['01001000', '01101001', '00110101']);
let b = '';
b += cell(60, 104, 90, 40, 'Character', { size: 16, weight: 700, fill: C.ink, color: '#ffffff', rx: 0 });
b += cell(150, 104, 90, 40, 'Code', { size: 16, weight: 700, fill: C.ink, color: '#ffffff', rx: 0 });
b += cell(240, 104, 7 * 40, 40, '7-bit ASCII pattern', { size: 16, weight: 700, fill: C.ink, color: '#ffffff', rx: 0 });
b += cell(540, 104, 320, 40, 'UTF-8 byte', { size: 16, weight: 700, fill: C.tealDark, color: '#ffffff', rx: 0 });
chars.forEach(([c, n], i) => {
  const y = 156 + i * 70;
  b += cell(60, y, 90, 50, c, { size: 24, weight: 700, rx: 0, fill: C.tealLight });
  b += cell(150, y, 90, 50, String(n), { size: 22, rx: 0 });
  b += bitRow(240, y, a7[i], { cw: 40, h: 50, size: 22 });
  b += bitRow(540, y, u8[i], { cw: 40, h: 50, size: 22 });
});
b += ctext(450, 396, 'In 7-bit ASCII each pattern has 7 bits. In UTF-8 each of these characters is a full byte (8 bits).', { size: 17, fill: C.muted });
b += ctext(450, 424, 'Yellow cell = bit 1, white cell = bit 0.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-hi5-ascii-utf8',
  after: '## ASCII',
  svg: svg(W, 456, 'Encoding "Hi5" in ASCII and UTF-8', b),
  alt: 'H is code 72, 7-bit pattern 1001000, UTF-8 byte 01001000. i is code 105, pattern 1101001, byte 01101001. 5 is code 53, pattern 0110101, byte 00110101.',
  caption: 'Hi5 in 7-bit ASCII: H = 72 = 1001000, i = 105 = 1101001, 5 = 53 = 0110101. In UTF-8 each is a full byte.',
}];
