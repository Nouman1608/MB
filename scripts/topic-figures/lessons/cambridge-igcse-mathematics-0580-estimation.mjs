// Cambridge IGCSE Mathematics 0580 1.9 estimation: the notes' example 52.3 / 2.86 is about 50 / 3 (an underestimate).
import { C, S, fig, t, panel, rect, ck, eqrow, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-estimation';
export const needles = ['52.3 ÷ 2.86', '50 ÷ 3'];
ck(Math.round(52.3 / 10) * 10, 50); ck(Math.round(2.86), 3);
ck(Math.round((50 / 3) * 10) / 10, 16.7);
ck(50 < 52.3 ? 1 : 0, 1); ck(3 > 2.86 ? 1 : 0, 1); // numerator rounded down, denominator rounded up
const o = [];
o.push(t(40, 128, 'Estimate 52.3 ÷ 2.86', { size: 24, weight: 700, fill: C.tealDark }));
const rows = [
  ['Line 1', 'every number rounded to 1 s.f.', '52.3 → 50 and 2.86 → 3'],
  ['Line 2', 'the rounded calculation', '50 ÷ 3'],
  ['Line 3', 'the estimate', '≈ 16.7'],
];
rows.forEach(([a, b, c], i) => {
  const y = 160 + i * 96;
  o.push(rect(40, y, 820, 78, '#ffffff', C.panelEdge, 2.5, 12));
  o.push(rect(40, y, 110, 78, i === 2 ? C.cream : C.tealLight, C.panelEdge, 2.5, 12));
  o.push(t(95, y + 47, a, { size: 21, weight: 700, anchor: 'middle' }));
  o.push(t(170, y + 32, b, { size: 17, fill: C.muted }));
  o.push(t(170, y + 62, c, { size: 24, weight: 700, fill: i === 2 ? C.rust : C.ink }));
});
o.push(steps(40, 470, 820, 'Over or under?', [
  ['The numerator went down (52.3 → 50) and the denominator went up (2.86 → 3).', { size: 18 }],
  ['Both make the estimate smaller, so it is an underestimate.', { size: 18, weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-estimate-three-lines', '## Estimating a calculation',
  S(640, 'Estimating a calculation in three lines', o.join('\n')),
  'The estimate of 52.3 divided by 2.86 in three lines: round each number to one significant figure, 52.3 to 50 and 2.86 to 3; the rounded calculation is 50 divided by 3; the estimate is about 16.7. The numerator was rounded down and the denominator up, so the estimate is an underestimate.',
  'Estimating 52.3 ÷ 2.86 in three lines: 50 ÷ 3 ≈ 16.7. Rounding the numerator down and the denominator up makes the estimate smaller: an underestimate.')];
