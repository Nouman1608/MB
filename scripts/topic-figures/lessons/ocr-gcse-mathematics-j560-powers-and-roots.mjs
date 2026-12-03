// OCR GCSE Maths J560 3.01 Powers and roots: the rules of indices in one place.
import { C, t, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-powers-and-roots';
const o = [];
const rules = [
  ['aᵐ × aⁿ = aᵐ⁺ⁿ', 'multiply: add the indices', false],
  ['aᵐ ÷ aⁿ = aᵐ⁻ⁿ', 'divide: subtract the indices', false],
  ['(aᵐ)ⁿ = aᵐⁿ', 'power of a power: multiply', false],
  ['a⁰ = 1', 'zero index', false],
  ['a⁻ⁿ = 1/aⁿ', 'negative index: reciprocal', false],
  ['(a/b)⁻ⁿ = (b/a)ⁿ', 'negative power of a fraction: flip', false],
  ['a^(1/n) = ⁿ√a', 'fractional index: root (Higher)', true],
  ['a^(m/n) = (ⁿ√a)ᵐ', 'root and power (Higher)', true],
];
rules.forEach(([r, d, hi], i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const x = 25 + col * 435, y = 125 + row * 98;
  o.push(box(x, y, 415, 84, [[r, { size: 26, weight: 700 }], [d, { size: 17, fill: C.muted }]], { fill: hi ? '#f2e7b8' : '#ffffff', size: 20 }));
});
o.push(box(25, 530, 850, 56, ['These laws only work when the bases are the same.'], { size: 21, weight: 700, fill: '#eef3f2', edge: C.tealDark }));
export const figures = [{
  name: '01-index-laws', after: '## The laws of indices with numbers',
  svg: make('idx', 615, 'Rules of indices', o),
  alt: 'Eight index rules: a to the m times a to the n equals a to the m plus n; a to the m divided by a to the n equals a to the m minus n; a to the m to the n equals a to the mn; a to the 0 equals 1; a to the minus n equals 1 over a to the n; a over b to the minus n equals b over a to the n; a to the one over n is the nth root of a, and a to the m over n is the nth root of a to the power m, both Higher tier. The laws only work when the bases are the same.',
  caption: 'Index laws: the first three need the same base. Fractional indices (shaded) are Higher tier only.',
}];
