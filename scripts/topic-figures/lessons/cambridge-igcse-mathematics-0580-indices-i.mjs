// Cambridge IGCSE Mathematics 0580 indices I: the notes' worked line 4^3 x 2^-5 = 2.
import { C, S, fig, t, panel, ck, near, sup } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-indices-i';
export const needles = ['4³ × 2⁻⁵', '(2²)³'];
near(4 ** 3 * 2 ** -5, 2, 1e-12); ck((2 ** 2) ** 3, 4 ** 3); ck(2 ** 6 * 2 ** -5, 2); ck(6 + -5, 1);
const o = [];
o.push(panel(30, 100, 840, 500));
o.push(t(60, 148, 'Simplify a product of powers', { size: 22, weight: 700, fill: C.tealDark }));
const rows = [
  ['1. Same base? Rewrite 4 as 2²', `4${sup('3')} × 2${sup('−5')}`, false],
  ['2. Power of a power: multiply the indices', `(2${sup('2')})${sup('3')} × 2${sup('−5')}`, false],
  ['3. Multiplying: add the indices, 6 + (−5) = 1', `2${sup('6')} × 2${sup('−5')}`, false],
  ['4. Evaluate the single power', `2${sup('1')} = 2`, true],
];
rows.forEach(([cap, expr, last], i) => {
  const y = 200 + i * 96;
  o.push(t(60, y, cap, { size: 18, fill: C.muted }));
  o.push(`<text x="110" y="${y + 46}" font-size="34" font-weight="${last ? 700 : 400}" fill="${last ? C.rust : C.ink}">${i ? '= ' : ''}${expr}</text>`);
});
o.push(t(60, 580, 'The first three rules need the same base.', { size: 17, fill: C.muted }));
export const figures = [fig('01-simplify-powers', '## The rules of indices',
  S(640, 'Simplifying a product of powers', o.join('\n')),
  'Four lines of working: 4 cubed times 2 to the power minus 5; rewrite 4 as 2 squared to get (2 squared) cubed times 2 to the minus 5; multiply the indices and add 6 + (−5) to get 2 to the 6 times 2 to the minus 5; the answer is 2 to the 1, which is 2.',
  'Simplifying 4³ × 2⁻⁵ = (2²)³ × 2⁻⁵ = 2⁶ × 2⁻⁵ = 2¹ = 2, using the same base and the rules for powers of a power and products.')];
