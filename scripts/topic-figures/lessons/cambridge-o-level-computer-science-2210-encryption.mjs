import { C, svg, tx, pill, dline, line, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-encryption';
export const figures = [];

{
  let b = '';
  const xs = [0, 1, 2, 3, 4].map((i) => 30 + i * 175), w = 140, y = 120, h = 100;
  b += pill(xs[0], y, w, h, ['Plaintext', 'readable data', 'to send'], { fill: C.cream, edge: C.olive, size: 16 });
  b += pill(xs[1], y, w, h, ['Encrypted with', 'the receiver\'s', 'public key'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  b += pill(xs[2], y, w, h, ['Ciphertext', 'meaningless if', 'intercepted'], { fill: '#f3d9c8', edge: C.rust, size: 16 });
  b += pill(xs[3], y, w, h, ['Decrypted with', 'the receiver\'s', 'private key'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  b += pill(xs[4], y, w, h, ['Plaintext', 'readable again', 'for the receiver'], { fill: C.cream, edge: C.olive, size: 16 });
  for (let i = 0; i < 4; i++) b += dline(xs[i] + w, y + h / 2, xs[i + 1], y + h / 2);
  const c1 = xs[1] + w / 2, c3 = xs[3] + w / 2;
  b += pill(c1 - 125, 290, 250, 80, ['Public key', 'shared openly'], { fill: C.mustard, edge: C.ink, size: 18 });
  b += pill(c3 - 145, 290, 290, 80, ['Private key', 'kept secret, never transmitted'], { fill: C.mustard, edge: C.ink, size: 17 });
  b += dline(c1, 290, c1, y + h + 4, { w: 3 });
  b += dline(c3, 290, c3, y + h + 4, { w: 3 });
  b += line(c1, 395, c3, 395, C.tealDark, 3);
  b += line(c1, 385, c1, 395, C.tealDark, 3);
  b += line(c3, 385, c3, 395, C.tealDark, 3);
  b += tx((c1 + c3) / 2, 425, 'The receiver\'s key pair: linked, but only the private key decrypts', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  const p = textPanel(30, 450, 840, [
    'An interceptor who has the public key still cannot read the message: the public key does not decrypt. Each receiver needs their own key pair.',
  ], { size: 17 });
  b += p.svg;
  figures.push({
    name: '01-asymmetric-encryption',
    svg: svg(900, 450 + p.height + 30, 'Asymmetric encryption: whose key?', b),
    alt: 'Plaintext is encrypted with the receiver\'s public key, which is shared openly, to give ciphertext that is meaningless if intercepted. The receiver decrypts it with their own private key, which is kept secret and never transmitted, to get the plaintext again. The public key does not decrypt.',
    caption: 'Asymmetric encryption: the receiver\'s public key encrypts and the receiver\'s private key decrypts.',
    after: '## Part 4: asymmetric encryption',
  });
}
