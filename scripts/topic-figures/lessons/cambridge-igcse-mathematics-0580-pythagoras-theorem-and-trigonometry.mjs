// Cambridge IGCSE Mathematics 0580 3D Pythagoras and trigonometry: the notes' two-triangle chain (square pyramid, base 8 cm, height 7 cm).
import { C, S, fig, t, poly, polyline, line, dot, halo, steps, ck, near, dist, mid, angAt, angMark, rightMark, along } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-pythagoras-theorem-and-trigonometry';
export const needles = ['8√2', '51.1'];
const AC = Math.hypot(8, 8), MA = AC / 2;
near(AC, 8 * Math.SQRT2, 1e-9); near(MA, 4 * Math.SQRT2, 1e-9); near(MA, 5.656, 0.001);
const theta = Math.atan2(7, MA) * 180 / Math.PI;
near(theta, 51.05, 0.01); near(+theta.toFixed(1), 51.1, 1e-9); near(Math.tan(theta * Math.PI / 180), 7 / MA, 1e-9);
const o = [];
// triangle 1: the base, flat (scale 20 px per cm)
const s1 = 20, A1 = [60, 340], B1 = [60 + 8 * s1, 340], C1 = [60 + 8 * s1, 340 - 8 * s1], M1 = mid(A1, C1);
near(dist(A1, C1) / s1, AC, 1e-9); near(angAt(B1, A1, C1), 90, 1e-9);
o.push(t(140 + 20, 142, 'Triangle 1: the base, flat', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(poly([A1, B1, C1], '#eaf2f0', C.ink, 3));
o.push(line(A1[0], A1[1], M1[0], M1[1], C.rust, 6));
o.push(rightMark(B1, A1, C1, 16));
o.push(dot(M1[0], M1[1], C.mustard, 7));
o.push(halo(A1[0] - 8, A1[1] + 28, 'A', { size: 21, weight: 700, anchor: 'middle' }), halo(B1[0] + 4, B1[1] + 28, 'B', { size: 21, weight: 700, anchor: 'middle' }), halo(C1[0] + 18, C1[1] - 4, 'C', { size: 21, weight: 700, anchor: 'middle' }));
o.push(halo(M1[0] + 20, M1[1] + 18, 'M', { size: 21, weight: 700, anchor: 'middle' }));
o.push(t((A1[0] + B1[0]) / 2, B1[1] + 28, '8', { size: 20, weight: 700, anchor: 'middle' }), t(B1[0] + 26, (B1[1] + C1[1]) / 2 + 6, '8', { size: 20, weight: 700, anchor: 'middle' }));
o.push(along(M1, C1, 'AC = 8√2', 24, B1, { size: 19, fill: C.tealDark }));
// triangle 2: vertical, right angle at M
const s2 = 24, A2 = [440, 340], M2 = [440 + MA * s2, 340], V2 = [M2[0], 340 - 7 * s2];
near(angAt(A2, M2, V2), theta, 1e-6);
o.push(t(410, 142, 'Triangle 2: vertical', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(poly([A2, M2, V2], '#eaf2f0', C.ink, 3));
o.push(line(A2[0], A2[1], M2[0], M2[1], C.rust, 6));
o.push(rightMark(M2, A2, V2, 16));
const am = angMark(A2, M2, V2, 44, 70, C.olive, '#eee7c0');
o.push(am.svg, halo(am.mid[0] + 6, am.mid[1] + 6, 'θ', { size: 22, weight: 700, fill: C.olive, anchor: 'middle' }));
o.push(halo(A2[0] - 8, A2[1] + 28, 'A', { size: 21, weight: 700, anchor: 'middle' }), halo(M2[0] + 4, M2[1] + 28, 'M', { size: 21, weight: 700, anchor: 'middle' }), halo(V2[0] + 4, V2[1] - 12, 'V', { size: 21, weight: 700, anchor: 'middle' }));
o.push(t(M2[0] + 18, (M2[1] + V2[1]) / 2 + 6, 'VM = 7', { size: 20, weight: 700, anchor: 'start' }));
o.push(t((A2[0] + M2[0]) / 2, M2[1] + 60, 'MA = 4√2 = 5.656...', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(steps(40, 415, 820, 'Triangle 2 gives the angle between VA and the base', [
  ['tan θ = VM / MA = 7 / 5.656...', {}],
  ['θ = 51.05...° → 51.1°', { weight: 700, fill: C.olive }],
], { size: 21 }).svg);
export const figures = [fig('01-two-triangle-chain', '### Worked example 2: a rectangle-based pyramid (calculator)',
  S(580, 'Two triangles: square pyramid, base 8 cm, height 7 cm', o.join('\n')),
  'Two flat right-angled triangles for a square-based pyramid with base side 8 cm and vertex V 7 cm above the centre M. Triangle 1, the base, has legs 8 and 8, so AC = 8√2 and MA = 4√2 = 5.656. Triangle 2, vertical, has the right angle at M with VM = 7 and MA = 5.656, so tan θ = 7 / 5.656 and θ = 51.1 degrees.',
  'Square pyramid, base 8 cm, height 7 cm: AC = 8√2, MA = 4√2 = 5.656..., then tan θ = 7 / 5.656..., so the angle between VA and the base is 51.1°.')];
