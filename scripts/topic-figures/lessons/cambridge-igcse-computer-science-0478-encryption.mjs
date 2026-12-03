import { C, svg, t, arrow, panel } from '../style.mjs';
import { box, tc, circ, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-encryption';

let b = '';
const panelW = 410;
function column(x, title, fill, edge, items, weak) {
  let s = panel(x, 120, panelW, 590, '#ffffff', edge);
  s += t(x + panelW / 2, 158, title, { size: 23, weight: 700, anchor: 'middle', fill: edge });
  items.forEach((lines, i) => {
    const y = 182 + i * 86;
    s += `<rect x="${x + 20}" y="${y}" width="${panelW - 40}" height="64" rx="10" fill="${fill}" stroke="${edge}" stroke-width="2"/>`;
    s += circ(x + 44, y + 32, 15, String(i + 1), C.mustard, 16);
    lines.forEach((l, j) => { s += t(x + 70, y + (lines.length === 1 ? 38 : 27 + j * 22), l, { size: 17 }); });
    if (i < items.length - 1) s += arrow(x + 44, y + 66, x + 44, y + 84, { w: 2.5 });
  });
  const wy = 182 + items.length * 86 + 4;
  weak.forEach((l, j) => { s += t(x + 24, wy + 20 + j * 22, l[0], { size: 16, weight: l[1] ? 700 : 400, fill: l[2] || C.ink }); });
  return s;
}
b += column(30, 'Symmetric: one shared key', C.tealLight, C.tealDark, [
  ['One secret key is shared', 'by sender and receiver'],
  ['Sender encrypts the plaintext', 'with the key'],
  ['The ciphertext is sent'],
  ['Receiver decrypts with', 'the same key'],
], [
  ['Weakness: the key must be sent to the', 0, C.rust], ['receiver first. If it is intercepted, every', 0, C.rust], ['message encrypted with it can be read.', 0, C.rust],
  ['Strength: simple and quick.', 0, C.tealDark],
]);
b += column(460, 'Asymmetric: a key pair', C.cream, C.olive, [
  ['Receiver creates a key pair'],
  ['Receiver shares the public key', 'with the sender'],
  ['Sender encrypts with the', "receiver's public key"],
  ['The ciphertext is sent'],
  ['Receiver decrypts with their', 'own private key'],
], [
  ['Strength: the private key never travels,', 0, C.tealDark], ['so it cannot be intercepted.', 0, C.tealDark],
  ['Weakness: more complex and slower.', 0, C.rust],
]);

export const figures = [{
  name: '01-symmetric-vs-asymmetric',
  after: '## Comparing the two methods',
  svg: svg(W, 740, 'Symmetric and asymmetric encryption', b, 'Who holds which key?'),
  alt: 'Two columns of steps. Symmetric encryption: one secret key is shared by sender and receiver, the sender encrypts the plaintext with the key, the ciphertext is sent and the receiver decrypts with the same key. Its weakness is that the key must be sent first and could be intercepted. Asymmetric encryption: the receiver creates a key pair, shares the public key with the sender, the sender encrypts with the receiver\'s public key, the ciphertext is sent and the receiver decrypts with their own private key, which never travels.',
  caption: 'Symmetric encryption uses one shared key; asymmetric encryption uses a public key to encrypt and the receiver\'s private key to decrypt.',
}];
