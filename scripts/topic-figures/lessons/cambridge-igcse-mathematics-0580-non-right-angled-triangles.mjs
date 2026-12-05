// Cambridge IGCSE Mathematics 0580 6.5 non-right-angled triangles: the notes' ambiguous case A = 70 degrees, a = 12, b = 9.
import { C, S, fig, t, poly, angMark, angAt, dist, near, ck, halo, label, steps, along, rad, deg, mid } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-non-right-angled-triangles';
export const needles = ['A = 70°', '44.8°'];
const A_ = 70, a = 12, b = 9;
const sinB = (b * Math.sin(rad(A_))) / a; near(sinB, 0.7047, 5e-4);
const B1 = deg(Math.asin(sinB)), B2 = 180 - B1; near(B1, 44.8, 0.05); near(B2, 135.2, 0.05);
ck(A_ + B2 > 180 ? 1 : 0, 1); ck(b < a ? 1 : 0, 1);
const Cang = 180 - A_ - B1, c = (a * Math.sin(rad(Cang))) / Math.sin(rad(A_));
const k = 30; // px per unit length
const P_A = [70, 380], P_B = [70 + c * k, 380], P_C = [70 + b * Math.cos(rad(A_)) * k, 380 - b * Math.sin(rad(A_)) * k];
near(dist(P_A, P_C) / k, b, 1e-9); near(dist(P_B, P_C) / k, a, 1e-6);
near(angAt(P_A, P_B, P_C), 70, 1e-6); near(angAt(P_B, P_A, P_C), 44.8, 0.05);
const o = [];
o.push(poly([P_A, P_B, P_C], C.tealLight, C.ink, 4));
const mA = angMark(P_A, P_B, P_C, 38, 62, C.rust), mB = angMark(P_B, P_A, P_C, 34, 64, C.olive);
o.push(mA.svg, mB.svg);
o.push(label(mA.mid[0] + 2, mA.mid[1] + 6, '70°', { size: 18, fill: C.rust }));
o.push(halo(P_B[0] - 92, P_B[1] - 22, '44.8°', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(label(P_A[0] - 22, P_A[1] + 6, 'A', { size: 22 }), label(P_B[0] + 22, P_B[1] + 6, 'B', { size: 22 }), label(P_C[0] - 8, P_C[1] - 26, 'C', { size: 22 }));
o.push(along(P_A, P_C, 'b = 9', 22, P_B, { fill: C.ink }));
o.push(along(P_B, P_C, 'a = 12', 22, P_A, { fill: C.ink }));
o.push(steps(430, 120, 440, 'A = 70°, a = 12, b = 9: find B', [
  ['sin B = 9 sin 70° ÷ 12 = 0.7047…', {}],
  ['B = 44.8°  or  B = 135.2°', {}],
  ['70° + 135.2° &gt; 180°, so reject 135.2°', { size: 18 }],
  ['b is shorter than a, so B is smaller than A', { size: 18 }],
  ['Only B = 44.8°', { weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-ambiguous-case', '## The ambiguous case',
  S(450, 'The ambiguous case: two possible angles, one triangle', o.join('\n')),
  'A triangle ABC drawn to scale with angle A = 70 degrees, side a = 12 opposite A and side b = 9. The sine rule gives sin B = 0.7047, so B could be 44.8 degrees or 135.2 degrees, but 70 + 135.2 is more than 180, so only B = 44.8 degrees is possible.',
  'Ambiguous case: A = 70°, a = 12, b = 9 gives sin B = 0.7047…, so B = 44.8° or 135.2°. Since 70° + 135.2° > 180°, only B = 44.8° works (b is shorter than a, so B is smaller than A).')];
