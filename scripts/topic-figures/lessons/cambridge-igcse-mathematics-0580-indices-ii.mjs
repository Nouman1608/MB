// Cambridge IGCSE Mathematics 0580 indices II: the notes' (Extended) equation 27^x = 9^(x+1).
import { C, S, fig, t, panel, ck, sup } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-indices-ii';
export const needles = ['27ˣ = 9ˣ⁺¹', '729'];
ck(3 ** 3, 27); ck(3 ** 2, 9); const x = 2; ck(3 * x, 2 * x + 2); ck(27 ** 2, 729); ck(9 ** (x + 1), 729);
const o = [];
o.push(panel(30, 100, 840, 520));
o.push(`<text x="60" y="148" font-size="26" font-weight="700" fill="${C.tealDark}">Solve 27${sup('x')} = 9${sup('x+1')} (Extended)</text>`);
const rows = [
  ['1. Write both sides as powers of the same base', `27 = 3${sup('3')}   and   9 = 3${sup('2')}`, false],
  ['2. Tidy each side into a single power', `3${sup('3x')} = 3${sup('2x+2')}`, false],
  ['3. Equate the indices and solve', `3x = 2x + 2   →   x = 2`, true],
  ['4. Check by substituting', `27${sup('2')} = 729   and   9${sup('3')} = 729`, false],
];
rows.forEach(([cap, expr, hi], i) => {
  const y = 200 + i * 100;
  o.push(t(60, y, cap, { size: 18, fill: C.muted }));
  o.push(`<text x="110" y="${y + 48}" font-size="34" font-weight="${hi ? 700 : 400}" fill="${hi ? C.rust : C.ink}">${expr}</text>`);
});
export const figures = [fig('01-solve-index-equation', '## Equations with the unknown in the index',
  S(660, 'Solving an index equation', o.join('\n')),
  'Four steps solve 27 to the power x equals 9 to the power x plus 1: write 27 as 3 cubed and 9 as 3 squared; this gives 3 to the 3x equals 3 to the 2x plus 2; equate the indices 3x = 2x + 2 so x = 2; check that 27 squared and 9 cubed are both 729.',
  'Solving 27ˣ = 9ˣ⁺¹: with 27 = 3³ and 9 = 3², 3³ˣ = 3²ˣ⁺², so 3x = 2x + 2 and x = 2. Check: 27² = 729 and 9³ = 729.')];
