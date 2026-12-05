// Cambridge IGCSE Mathematics 0580 introduction to algebra: the notes' worked reminder, substituting x = -2 and y = 5.
import { C, S, fig, t, box, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-introduction-to-algebra';
export const needles = ['x = −2', '(4x)²', '64'];
const x = -2, y = 5;
ck(4 * x ** 2, 16); ck((4 * x) ** 2, 64); ck(x * y - y, -15); ck((y - x) ** 2, 49); ck(x ** 3 + 2 * y, 2);
ck(-(2 ** 2), -4); ck((-2) ** 2, 4);
const o = [];
o.push(t(450, 128, 'x = −2 and y = 5', { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(box(235, 215, 390, 110, ['4x² = 4 × (−2)² = 4 × 4', '= 16'], { fill: C.tealLight, edge: C.tealDark, size: 22 }));
o.push(box(665, 215, 390, 110, ['(4x)² = (−8)²', '= 64'], { fill: C.cream, edge: C.rust, size: 22 }));
o.push(t(450, 222, '≠', { size: 36, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(450, 298, 'Brackets matter: square only the x, or square the whole 4x.', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(steps(40, 325, 820, 'More substitutions: write each value in brackets', [
  ['xy − y = (−2)(5) − 5 = −15', {}],
  ['(y − x)² = (5 − (−2))² = 7² = 49', {}],
  ['x³ + 2y = −8 + 10 = 2', {}],
], { size: 22 }).svg);
export const figures = [fig('01-substitution-reminder', '## Substituting into expressions and formulas (2.1.2)',
  S(510, 'Worked reminder: substitution', o.join('\n')),
  'Two boxes compare 4x squared, which is 4 × (−2) squared = 4 × 4 = 16, with (4x) squared, which is (−8) squared = 64, to show that brackets matter. Below, three more substitutions: xy − y = −15, (y − x) squared = 49 and x cubed + 2y = 2.',
  'With x = −2 and y = 5: 4x² = 16 but (4x)² = 64; xy − y = −15; (y − x)² = 49; x³ + 2y = 2.')];
