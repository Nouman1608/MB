// Cambridge IGCSE Mathematics 0580 geometrical constructions: the notes' triangle with sides 5, 6 and 10 cm.
import { C, S, fig, t, poly, line, dist, near, ck, steps, halo, label, arc, dirAng, along, f2 } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-geometrical-constructions';
export const needles = ['5, 6, 10', '5 + 6 = 11 > 10'];
const k = 40, AB = 10, AC = 5, BC = 6;
ck(AC + BC > AB ? 1 : 0, 1);
const A = [60, 380], B = [60 + AB * k, 380];
const cx = (AC * AC - BC * BC + AB * AB) / (2 * AB), cy = Math.sqrt(AC * AC - cx * cx);
const Cc = [A[0] + cx * k, A[1] - cy * k];
near(dist(A, Cc) / k, 5, 1e-9); near(dist(B, Cc) / k, 6, 1e-9);
const o = [];
o.push(poly([A, B, Cc], C.tealLight, C.ink, 4));
// construction arcs, left visible: radius 5 about A and radius 6 about B, each through C
const aA = dirAng(A, Cc), aB = dirAng(B, Cc);
o.push(arc(A[0], A[1], AC * k, aA - 9, aA + 9, C.rust, 3));
o.push(arc(B[0], B[1], BC * k, aB - 9, aB + 9, C.olive, 3));
o.push(`<circle cx="${f2(A[0])}" cy="${A[1]}" r="5" fill="${C.ink}"/><circle cx="${f2(B[0])}" cy="${B[1]}" r="5" fill="${C.ink}"/><circle cx="${f2(Cc[0])}" cy="${f2(Cc[1])}" r="5" fill="${C.ink}"/>`);
o.push(label(A[0] - 20, A[1] + 4, 'A', { size: 22 }), label(B[0] + 20, B[1] + 4, 'B', { size: 22 }), label(Cc[0] - 6, Cc[1] - 44, 'C', { size: 22 }));
o.push(t((A[0] + B[0]) / 2, A[1] + 34, '10 cm', { size: 20, weight: 700, anchor: 'middle' }));
o.push(along(A, Cc, '5 cm', 20, B, { fill: C.rust }));
o.push(along(B, Cc, '6 cm', 20, A, { fill: C.olive }));
o.push(t(A[0] + 20, 150, 'Compasses set to 5 cm, point on A: arc', { size: 17, fill: C.rust, weight: 700 }));
o.push(t(A[0] + 20, 176, 'Compasses set to 6 cm, point on B: arc', { size: 17, fill: C.olive, weight: 700 }));
o.push(steps(510, 230, 360, 'Triangle from three sides', [
  ['Check: 5 + 6 = 11 > 10, so it exists', { size: 16 }],
  ['1. Draw the longest side', { size: 17 }], ['2. Arc from one end', { size: 17 }], ['3. Arc from the other end', { size: 17 }], ['4. Join the crossing point to both ends', { size: 16 }], ['5. Leave both arcs', { size: 17, weight: 700 }],
], { size: 19 }).svg);
export const figures = [fig('01-triangle-from-three-sides', '## Constructing a triangle from three sides',
  S(480, 'Constructing a triangle from three sides', o.join('\n')),
  'A triangle with sides 10 cm, 5 cm and 6 cm, drawn to scale. The base AB is 10 cm. Construction arcs of radius 5 cm from A and 6 cm from B cross at C, and C is joined to A and B.',
  'Constructing a triangle with sides 5, 6 and 10 cm: draw the 10 cm side, then arcs of radius 5 cm and 6 cm from its ends cross at the third vertex. 5 + 6 = 11 > 10, so the triangle exists.')];
