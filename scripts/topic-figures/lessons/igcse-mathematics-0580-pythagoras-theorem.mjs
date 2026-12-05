// Cambridge IGCSE Mathematics 0580 Pythagoras' theorem: the notes' hidden triangle, isosceles with equal sides 10 cm and base 12 cm (height 8, area 48).
import { C, S, fig, t, poly, line, halo, steps, ck, near, dist, rightMark, along } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-pythagoras-theorem';
export const needles = ['10 cm', '12 cm', '48 cm'];
const h = Math.sqrt(100 - 36); near(h, 8, 1e-9); near(0.5 * 12 * h, 48, 1e-9);
const sc = 22, bx = 70, by = 330;
const L = [bx, by], R = [bx + 12 * sc, by], A = [bx + 6 * sc, by - 8 * sc], F = [A[0], by];
near(dist(L, A) / sc, 10, 1e-9); near(dist(R, A) / sc, 10, 1e-9);
const o = [];
o.push(poly([L, R, A], '#eaf2f0', C.ink, 3.5));
o.push(line(A[0], A[1], F[0], F[1], C.rust, 4));
o.push(rightMark(F, L, A, 16));
o.push(along(L, A, '10 cm', 22, R, { size: 20, fill: C.tealDark }), along(A, R, '10 cm', 22, L, { size: 20, fill: C.tealDark }));
o.push(t(A[0] + 14, F[1] - 52, '8 cm', { size: 20, weight: 700, anchor: 'start', fill: C.rust }));
o.push(t((L[0] + F[0]) / 2, by + 28, '6 cm', { size: 19, weight: 700, anchor: 'middle' }), t((F[0] + R[0]) / 2, by + 28, '6 cm', { size: 19, weight: 700, anchor: 'middle' }));
o.push(line(L[0], by + 46, R[0], by + 46, C.ink, 2.5), line(L[0], by + 38, L[0], by + 54, C.ink, 2.5), line(R[0], by + 38, R[0], by + 54, C.ink, 2.5));
o.push(t(F[0], by + 78, '12 cm', { size: 20, weight: 700, anchor: 'middle' }));
o.push(steps(430, 140, 430, 'Find the area', [
  ['half the base = 12 ÷ 2 = 6 cm', {}],
  ['height = √(100 − 36)', {}],
  ['= √64 = 8 cm', {}],
  ['area = ½ × 12 × 8 = 48 cm²', { weight: 700, fill: C.rust }],
], { size: 21 }).svg);
export const figures = [fig('01-isosceles-height', '## Using Pythagoras inside other shapes',
  S(470, 'A hidden right-angled triangle', o.join('\n')),
  'An isosceles triangle with equal sides 10 cm and base 12 cm. A height drawn to the base splits it into two right-angled triangles with half-base 6 cm. The height is the square root of 100 − 36, which is 8 cm, and the area is ½ × 12 × 8 = 48 square centimetres.',
  'Isosceles triangle, equal sides 10 cm, base 12 cm: half the base is 6 cm, the height is √(100 − 36) = 8 cm, and the area is ½ × 12 × 8 = 48 cm².')];
