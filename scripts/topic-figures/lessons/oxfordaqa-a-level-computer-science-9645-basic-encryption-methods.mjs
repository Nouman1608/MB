// Caesar cipher ZEBRA with key 5, and Vernam XOR of H (notes: "Caesar cipher", "Vernam cipher").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr, bitRow } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-basic-encryption-methods';
const A = (c) => c.charCodeAt(0) - 65;
const enc = (s, k) => [...s].map((c) => String.fromCharCode(((A(c) + k) % 26) + 65)).join('');
assert.equal(enc('ZEBRA', 5), 'EJGWF'); assert.equal(enc('YZ', 3), 'BC');
const pl = 'ZEBRA', ci = enc(pl, 5);
let b = ctext(450, 130, 'Key = 5: shift each letter 5 along the alphabet, wrapping from Z to A', { size: 18, fill: C.muted });
b += t(60, 190, 'Plaintext', { size: 18, weight: 700, fill: C.tealDark });
b += t(60, 380, 'Ciphertext', { size: 18, weight: 700, fill: C.rust });
[...pl].forEach((c, i) => {
  const x = 230 + i * 120;
  b += cell(x, 160, 80, 56, c, { size: 26, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
  b += t(x + 40, 240, 'position ' + A(c), { size: 15, fill: C.muted, anchor: 'middle' });
  b += arr(x + 40, 252, x + 40, 322, { color: C.olive, marker: 'ahO' });
  b += t(x + 50, 292, '+5', { size: 17, weight: 700, fill: C.olive });
  b += cell(x, 340, 80, 56, ci[i], { size: 26, weight: 700, fill: C.cream, edge: C.olive, sw: 3 });
  b += t(x + 40, 420, 'position ' + A(ci[i]), { size: 15, fill: C.muted, anchor: 'middle' });
});
b += ctext(450, 480, 'Positions: A = 0 to Z = 25. Z (25) + 5 = 30, which wraps to 4, so Z becomes E.', { size: 17, fill: C.ink });
b += ctext(450, 512, 'Decrypt by shifting back: EJGWF with key 5 gives ZEBRA (E back 5 is Z).', { size: 17, fill: C.ink });
export const figures = [{
  name: '01-caesar-zebra',
  after: '## The Caesar cipher',
  svg: svg(W, 560, 'Caesar cipher: ZEBRA with key 5', b),
  alt: 'Z E B R A with key 5 becomes E J G W F. Positions 25, 4, 1, 17, 0 each plus 5 (wrapping past 25) give 4, 9, 6, 22, 5. Decrypting EJGWF with key 5 gives ZEBRA.',
  caption: 'Caesar cipher with key 5: ZEBRA encrypts to EJGWF; Z wraps round to E.',
}];
