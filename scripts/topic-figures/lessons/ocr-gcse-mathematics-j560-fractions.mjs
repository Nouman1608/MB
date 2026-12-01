// OCR GCSE Maths J560 2.01 Fractions: a fraction of a quantity, and the reverse.
import { C, t, make, box, card, ln } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-fractions';
const o = [];
// bar model: Q split into b equal parts (5 drawn), a of them shaded (3 drawn)
const bx = 120, by = 190, bw = 660, bh = 70, n = 5, shaded = 3, pw = bw / n;
o.push(t(450, 150, 'a/b of Q', { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
for (let i = 0; i < n; i++) {
  o.push(`<rect x="${bx + i * pw}" y="${by}" width="${pw}" height="${bh}" fill="${i < shaded ? '#f2e7b8' : '#ffffff'}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(bx + i * pw + pw / 2, by + 43, 'Q ÷ b', { size: 21, anchor: 'middle', weight: i < shaded ? 700 : 400, fill: i < shaded ? C.ink : C.muted }));
}
o.push(`<path d="M${bx},${by - 14} L${bx + bw},${by - 14}" stroke="${C.muted}" stroke-width="2.5" fill="none"/>`);
o.push(t(bx + bw, by - 22, 'Q', { size: 22, weight: 700, anchor: 'end' }));
o.push(ln(bx + 4, by + bh + 22, bx + shaded * pw - 4, by + bh + 22, C.tealDark, 5));
o.push(t(bx + (shaded * pw) / 2, by + bh + 54, 'take a of the b equal parts: Q ÷ b × a', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(bx + shaded * pw + (n - shaded) * pw / 2, by + bh + 54, 'b equal parts in all', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(box(30, 330, 275, 130, [['“Of what is left”', { weight: 700 }], 'find what is left first,', 'then take the fraction'], { size: 19, fill: '#ffffff' }));
o.push(box(322, 330, 275, 130, [['Fraction greater than 1', { weight: 700 }], 'same method;', 'the answer is bigger than Q'], { size: 19, fill: '#ffffff' }));
o.push(box(614, 330, 256, 130, [['Whole from a part', { weight: 700 }], 'if a/b of N = P then', 'N = P ÷ a/b = P × b/a'], { size: 19, fill: '#ffffff' }));
o.push(box(30, 485, 840, 60, ['Divide by b and multiply by a, in either order, to keep the numbers whole.'], { size: 19, weight: 700, fill: '#eef3f2', edge: C.tealDark }));
export const figures = [{
  name: '01-fraction-of-quantity', after: '## Fractions of a quantity',
  svg: make('frac', 575, 'A fraction of a quantity', o),
  alt: 'A bar for the quantity Q split into b equal parts, each worth Q divided by b, with a of the parts shaded: a over b of Q equals Q divided by b times a. Three boxes: for of what is left, find what is left first; for a fraction greater than 1 the answer is bigger than Q; to find the whole from a part, N equals P divided by a over b, which is P times b over a.',
  caption: 'a/b of Q: divide Q into b equal parts and take a of them. Work backwards from a part P with N = P × b/a.',
}];
