// Cambridge IGCSE Mathematics 0580 4.7 circle theorems: the notes' Extended reminder (ABCD cyclic, ADC = 104 degrees).
import { C, S, fig, t, circle, poly, line, dash, angMark, angAt, pol, steps, ck, near, halo, label } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-circle-theorems';
export const needles = ['104°', '76°', '152°'];
const cx = 230, cy = 340, R = 150, O = [cx, cy];
// A and C 152 degrees apart at the centre, symmetric about the vertical; B on the major arc, D on the minor arc
const A = pol(cx, cy, R, 90 + 76), Cc = pol(cx, cy, R, 90 - 76), D = pol(cx, cy, R, 90), B = pol(cx, cy, R, 270);
near(angAt(O, A, Cc), 152, 1e-6); near(angAt(D, A, Cc), 104, 1e-6); near(angAt(B, A, Cc), 76, 1e-6);
ck(180 - 104, 76); ck(2 * 76, 152);
const o = [];
o.push(circle(cx, cy, R, '#ffffff', C.ink, 3));
o.push(poly([A, B, Cc, D], C.tealLight, C.ink, 4));
o.push(line(O[0], O[1], A[0], A[1], C.tealDark, 3));
o.push(line(O[0], O[1], Cc[0], Cc[1], C.tealDark, 3));
const aD = angMark(D, A, Cc, 30, 58, C.rust), aB = angMark(B, A, Cc, 40, 70, C.olive), aO = angMark(O, A, Cc, 30, 64, C.tealDark);
o.push(aD.svg, aB.svg, aO.svg);
o.push(label(aD.mid[0], aD.mid[1] + 4, '104°', { size: 19, fill: C.rust }));
o.push(label(aB.mid[0], aB.mid[1] - 6, '76°', { size: 19, fill: C.olive }));
o.push(label(aO.mid[0], aO.mid[1] + 24, '152°', { size: 19, fill: C.tealDark }));
o.push(`<circle cx="${cx}" cy="${cy}" r="5" fill="${C.ink}"/>`);
o.push(label(O[0] + 4, O[1] + 24, 'O', { size: 22 }));
o.push(label(A[0] - 22, A[1] - 6, 'A', { size: 22 }), label(Cc[0] + 22, Cc[1] - 6, 'C', { size: 22 }), label(D[0], D[1] - 24, 'D', { size: 22 }), label(B[0], B[1] + 26, 'B', { size: 22 }));
o.push(steps(470, 150, 400, 'ABCD cyclic, ADC = 104°', [
  ['Angle ABC = 180° − 104° = 76°', { weight: 700, fill: C.olive }],
  ['opposite angles of a cyclic', { size: 16, fill: C.muted }], ['quadrilateral sum to 180°', { size: 16, fill: C.muted }],
  ['Angle AOC = 2 × 76° = 152°', { weight: 700, fill: C.tealDark }],
  ['on the same arc as angle ABC:', { size: 16, fill: C.muted }], ['angle at the centre is twice the', { size: 16, fill: C.muted }], ['angle at the circumference', { size: 16, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-cyclic-quadrilateral-centre', '## The Extended theorems',
  S(560, 'Cyclic quadrilateral and the centre angle', o.join('\n')),
  'A circle with centre O and a cyclic quadrilateral ABCD. Angle ADC is 104 degrees, angle ABC is 76 degrees, and the angle AOC at the centre, standing on the same arc as angle ABC, is 152 degrees.',
  'ABCD is cyclic with angle ADC = 104°, so angle ABC = 180° − 104° = 76° and angle AOC = 2 × 76° = 152°.')];
