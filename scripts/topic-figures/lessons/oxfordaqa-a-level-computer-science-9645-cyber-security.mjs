// Toy RSA: encrypt/decrypt and sign/verify (notes: "Toy RSA reminder").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, arr, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-cyber-security';
const pm = (b, e, m) => { let r = 1n; b = BigInt(b) % m; for (let i = 0n; i < BigInt(e); i++) r = (r * b) % m; return Number(r); };
assert.equal(11 * 13, 143); assert.equal(7 * 103, 721); assert.equal(721, 6 * 120 + 1);
assert.equal(pm(9, 7, 143n), 48); assert.equal(pm(48, 103, 143n), 9);
assert.equal(pm(42, 103, 143n), 3); assert.equal(pm(3, 7, 143n), 42);

let b = '';
b += ctext(450, 128, 'p = 11, q = 13, n = 143.  Public exponent e = 7.  Private exponent d = 103.', { size: 18, fill: C.muted });
const row = (y, head, a, k1, l1, m, k2, l2, z, col1, col2) => {
  let s = t(40, y - 52, head, { size: 20, weight: 700, fill: C.tealDark });
  s += cell(40, y, 130, 70, a, { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark });
  s += arr(170, y + 35, 370, y + 35, { color: col1, marker: col1 === C.tealDark ? 'ahT' : 'ahR' });
  s += ctext(270, y - 2, [k1, l1], { size: 16, weight: 700 });
  s += cell(370, y, 130, 70, m, { size: 20, weight: 700, fill: C.cream, edge: C.olive });
  s += arr(500, y + 35, 700, y + 35, { color: col2, marker: col2 === C.tealDark ? 'ahT' : 'ahR' });
  s += ctext(600, y - 2, [k2, l2], { size: 16, weight: 700 });
  s += cell(700, y, 160, 70, z, { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark });
  return s;
};
b += row(240, 'Secret message: encrypt with the public key, decrypt with the private key', '9', 'public key (143, 7)', '9^7 mod 143', '48', 'private key (143, 103)', '48^103 mod 143', '9', C.tealDark, C.rust);
b += ctext(105, 332, 'message', { size: 15, fill: C.muted });
b += ctext(435, 332, 'encrypted', { size: 15, fill: C.muted });
b += ctext(780, 332, 'recovered', { size: 15, fill: C.muted });
b += row(440, 'Signature: sign the hash with the private key, verify with the public key', '42', 'private key (143, 103)', '42^103 mod 143', '3', 'public key (143, 7)', '3^7 mod 143', '42', C.rust, C.tealDark);
b += ctext(105, 532, 'hash', { size: 15, fill: C.muted });
b += ctext(435, 532, 'signature', { size: 15, fill: C.muted });
b += ctext(780, 532, 'matches the hash', { size: 15, fill: C.muted });
b += ctext(450, 570, 'These numbers are far too small to be secure.', { size: 17, fill: C.muted });
b += t(40, 610, 'Key: teal arrow = public key used; rust arrow = private key used.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-toy-rsa',
  after: '### Asymmetric (public/private key) encryption',
  svg: svg(W, 640, 'Toy RSA with n = 143', b),
  alt: 'Toy RSA with n 143, e 7, d 103. Encrypting 9 with the public key gives 48, and decrypting 48 with the private key gives 9. Signing the hash 42 with the private key gives 3, and verifying 3 with the public key gives 42.',
  caption: 'Toy RSA (n = 143): 9 encrypts to 48 and decrypts back to 9; the hash 42 signs to 3 and verifies back to 42. Far too small to be secure.',
}];
