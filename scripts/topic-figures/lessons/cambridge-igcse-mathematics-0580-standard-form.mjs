// Cambridge IGCSE Mathematics 0580 standard form: the notes' ordering example, smallest first: 6 x 10^-5, 2 x 10^-4, 0.0003, 1.5 x 10^-4.
import { C, S, fig, t, box, halo, steps, sup, ck, ok } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-standard-form';
export const needles = ['6 × 10⁻⁵', '1.5 × 10⁻⁴', '0.0003'];
// values as [A, n]; 0.0003 converted to standard form first
const vals = [[6, -5], [1.5, -4], [2, -4], [3, -4]];
const num = ([A, n]) => A * 10 ** n;
ck(num(vals[3]), 0.0003);
vals.forEach(([A]) => ok(A >= 1 && A < 10, 'A in [1, 10)'));
for (let i = 1; i < vals.length; i++) ok(num(vals[i]) > num(vals[i - 1]) + 1e-12, 'ascending');
const E = (A, n) => `${A} × 10${sup(String(n).replace('-', '−'))}`;
const w = 170, gap = 55, x0 = 27 + w / 2, cy = 215;
const o = [];
const boxes = [[E(6, -5)], [E(1.5, -4)], [E(2, -4)], ['0.0003', `= ${E(3, -4)}`]];
boxes.forEach((lines, i) => {
  const cx = x0 + i * (w + gap);
  o.push(box(cx, cy, w, 86, lines, { size: 24, edge: i === 3 ? C.rust : C.tealDark, fill: i === 3 ? '#f7e6dc' : '#ffffff' }));
  o.push(t(cx, cy + 74, `n = ${String(vals[i][1]).replace('-', '−')}, A = ${vals[i][0]}`, { size: 18, anchor: 'middle', fill: C.muted }));
  if (i < 3) o.push(t(cx + (w + gap) / 2, cy + 9, '&lt;', { size: 30, weight: 700, anchor: 'middle', fill: C.rust }));
});
o.push(t(450, 120, 'Smallest first', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(steps(150, 340, 600, 'Ordering', [
  ['1. Compare n first: the larger power is the larger number', { size: 19 }],
  ['2. If the powers are equal, compare A', { size: 19 }],
  ['3. Convert ordinary numbers first: 0.0003 = 3 × 10' + sup('−4'), { size: 19, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-ordering-standard-form', '## Ordering numbers in standard form',
  S(560, 'Ordering numbers in standard form', o.join('\n')),
  'Four numbers in order from smallest to largest: 6 × 10 to the power minus 5, 1.5 × 10 to the power minus 4, 2 × 10 to the power minus 4, and 0.0003, which is 3 × 10 to the power minus 4 in standard form. Below are the rules: compare the power n first, then A, and convert ordinary numbers first.',
  'Smallest first: 6 × 10⁻⁵, 1.5 × 10⁻⁴, 2 × 10⁻⁴, 0.0003.')];
