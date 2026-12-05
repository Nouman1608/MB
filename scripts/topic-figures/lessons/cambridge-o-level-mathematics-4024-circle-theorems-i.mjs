// Cambridge O Level Mathematics 4024 4.7 Circle theorems I: angle in a semicircle, angle at A = 36 degrees (notes worked pattern).
import { assert, C, svg, panel, t, line, circle, poly, rightMark, wedge, pol, unit, W, fig, near, deg } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-circle-theorems-i';
export const notesAfter = '## Worked patterns';
export const needles = ['36°', '54°'];

const r = 190, O = [300, 330];
const Aa = [O[0] - r, O[1]], Bb = [O[0] + r, O[1]];
const Cc = pol(O[0], O[1], r, 72); // central angle BOC = 72 -> angle at circumference A = 36
const ang = (P, Q, R) => { const a = [Q[0] - P[0], Q[1] - P[1]], b = [R[0] - P[0], R[1] - P[1]]; return deg(Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b)))); };
assert.ok(near(ang(Aa, Bb, Cc), 36)); assert.ok(near(ang(Cc, Aa, Bb), 90)); assert.ok(near(ang(Bb, Aa, Cc), 54));
const o = [];
o.push(circle(O[0], O[1], r, C.tealLight, C.ink, 4));
o.push(poly([Aa, Bb, Cc], 'none', C.ink, 4));
o.push(line(Aa[0], Aa[1], Bb[0], Bb[1], C.tealDark, 5));
o.push(rightMark(Cc, unit(Cc, Aa), unit(Cc, Bb), 20, C.ink));
o.push(wedge(Aa[0], Aa[1], 60, 0, 36, C.cream, C.olive));
o.push(wedge(Bb[0], Bb[1], 60, 180 - 54, 180, C.sand, C.olive));
o.push(t(Aa[0] + 78, Aa[1] - 10, '36°', { size: 22, weight: 700, fill: C.olive }));
o.push(t(Bb[0] - 100, Bb[1] - 24, '54°', { size: 22, weight: 700, fill: C.olive }));
o.push(t(Cc[0] - 6, Cc[1] - 22, 'C', { size: 24, weight: 700, anchor: 'middle' }));
o.push(t(Aa[0] - 14, Aa[1] + 8, 'A', { size: 24, weight: 700, anchor: 'end' }));
o.push(t(Bb[0] + 14, Bb[1] + 8, 'B', { size: 24, weight: 700 }));
o.push(t(O[0], O[1] + 34, 'O', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(`<circle cx="${O[0]}" cy="${O[1]}" r="4" fill="${C.tealDark}"/>`);
o.push(panel(560, 170, 300, 240));
o.push(t(580, 212, 'AB is a diameter', { size: 20, weight: 700 }));
o.push(t(580, 250, 'Angle at C = 90°', { size: 22, weight: 700, fill: C.tealDark }));
o.push(t(580, 280, '(angle in a semicircle)', { size: 17, fill: C.muted }));
o.push(t(580, 325, 'Angle at A = 36°', { size: 21 }));
o.push(t(580, 365, 'Angle at B = 180 − 90 − 36', { size: 21 }));
o.push(t(580, 397, '= 54°', { size: 23, weight: 700, fill: C.olive }));
export const figures = [fig('01-angle-in-semicircle', '## Theorem 1: the angle in a semicircle',
  svg(W, 580, 'Angle in a semicircle', o.join('\n'), 'Triangle ABC inside a circle with AB as a diameter'),
  'A circle with diameter AB and a point C on the circumference. Angle at C is a right angle, angle at A is 36 degrees, and angle at B is 54 degrees.',
  'Angle in a semicircle: with AB a diameter and angle A = 36°, angle C = 90° and angle B = 180° − 90° − 36° = 54°.')];
