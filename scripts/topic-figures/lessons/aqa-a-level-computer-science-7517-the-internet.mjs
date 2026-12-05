// Toy asymmetric encryption check from the revision notes (4.9.3): public key (33, 3), private key (33, 7). Values are recomputed.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, arr, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-the-internet';
export const keys = ['(33, 3)', '(33, 7)', '31', '14'];

const pm = (b, e, m) => Number((BigInt(b) ** BigInt(e)) % BigInt(m));
const c = pm(4, 3, 33), back = pm(c, 7, 33), s = pm(5, 7, 33), v = pm(s, 3, 33);
assert.equal(c, 31); assert.equal(back, 4); assert.equal(s, 14); assert.equal(v, 5);

function row(y, title, a, step1, mid, step2, z) {
  let o = panel(30, y, 840, 180);
  o += t(56, y + 36, title, { size: 20, weight: 700 });
  const bx = [50, 395, 740], by = y + 90;
  o += box(bx[0], by, 110, 56, a[0], [a[1]], { size: 17, fill: C.cream });
  o += box(bx[1], by, 110, 56, mid[0], [mid[1]], { size: 17, fill: '#d6dff0' });
  o += box(bx[2], by, 110, 56, z[0], [z[1]], { size: 17, fill: C.cream });
  o += arr(bx[0] + 114, by + 28, bx[1] - 6, by + 28, { w: 3.5 });
  o += arr(bx[1] + 114, by + 28, bx[2] - 6, by + 28, { w: 3.5 });
  o += ctext((bx[0] + 110 + bx[1]) / 2, by - 30, step1, { size: 16, weight: 700, fill: C.tealDark, lh: 1.25 });
  o += ctext((bx[1] + 110 + bx[2]) / 2, by - 30, step2, { size: 16, weight: 700, fill: C.tealDark, lh: 1.25 });
  return o;
}
let b = row(108, 'Send a secret message: encrypt with the receiver\'s public key', ['Message', '4'],
  ['Encrypt with the public key (33, 3):', `4 ^ 3 mod 33`], ['Ciphertext', String(c)],
  ['Decrypt with the private key (33, 7):', `${c} ^ 7 mod 33`], ['Message', String(back)]);
b += row(308, 'Sign: encrypt the hash with the sender\'s private key', ['Hash', '5'],
  ['Encrypt with the private key (33, 7):', `5 ^ 7 mod 33`], ['Signature', String(s)],
  ['Decrypt with the public key (33, 3):', `${s} ^ 3 mod 33`], ['Hash', String(v)]);
export const figures = [{
  name: '01-toy-key-pair',
  after: '### Symmetric and asymmetric encryption',
  svg: svg(W, 520, 'Public and private keys: a toy check', b),
  alt: 'With the public key (33, 3) and the private key (33, 7): the message 4 is encrypted with the receiver\'s public key as 4 to the power 3 mod 33, giving 31, and decrypted with the private key as 31 to the power 7 mod 33, giving 4. To sign, the hash 5 is encrypted with the sender\'s private key as 5 to the power 7 mod 33, giving 14, and decrypted with the public key as 14 to the power 3 mod 33, giving 5.',
  caption: 'Toy keys (33, 3) and (33, 7): message 4 becomes 31 and back to 4; signed hash 5 becomes 14 and back to 5.',
}];
