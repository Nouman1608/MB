// Cambridge IGCSE Mathematics 0580 right-angled triangles: the notes' bearing reminder, Q is 5 km east and 8 km south of P (bearing 148.0 degrees).
import { C, S, fig, t, poly, line, halo, steps, near, dist, angAt, arc, pol, rightMark, along, deg, dot } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-right-angled-triangles';
export const needles = ['148.0', '57.99'];
const ang = deg(Math.atan(8 / 5));
near(ang, 57.99, 0.005); near(90 + ang, 148.0, 0.05);
const sc = 34, P = [110, 170], R = [P[0] + 5 * sc, P[1]], Q = [R[0], P[1] + 8 * sc];
near(angAt(P, R, Q), ang, 1e-9); near(angAt(R, P, Q), 90, 1e-9); near(dist(P, Q) / sc, Math.hypot(5, 8), 1e-9);
const o = [];
o.push(poly([P, R, Q], '#eaf2f0', C.ink, 3));
o.push(rightMark(R, P, Q, 16));
// north line and bearing arc (clockwise from north to PQ = 90 + 57.99)
o.push(line(P[0], P[1], P[0], P[1] - 70, C.ink, 3.5));
o.push(`<polygon points="${P[0]},${P[1] - 84} ${P[0] - 8},${P[1] - 66} ${P[0] + 8},${P[1] - 66}" fill="${C.ink}"/>`);
o.push(halo(P[0], P[1] - 94, 'N', { size: 21, weight: 700, anchor: 'middle' }));
o.push(arc(P[0], P[1], 56, -ang, 90, C.rust, 3.5));
const lb = pol(P[0], P[1], 88, 48);
o.push(halo(lb[0] + 8, lb[1] + 4, '148.0°', { size: 19, weight: 700, fill: C.rust, anchor: 'middle' }));
o.push(arc(P[0], P[1], 36, -ang, 0, C.olive, 3));
o.push(halo(P[0] + 68, P[1] + 34, '57.99...°', { size: 17, weight: 700, fill: C.olive, anchor: 'start' }));
o.push(dot(P[0], P[1], C.mustard, 6), dot(Q[0], Q[1], C.mustard, 6));
o.push(halo(P[0] - 22, P[1] + 22, 'P', { size: 22, weight: 700, anchor: 'middle' }), halo(Q[0] + 4, Q[1] + 34, 'Q', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t((P[0] + R[0]) / 2 + 40, P[1] - 14, '5 km east', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(R[0] + 16, (R[1] + Q[1]) / 2 + 6, '8 km south', { size: 19, weight: 700, anchor: 'start', fill: C.tealDark }));
o.push(steps(500, 140, 380, 'Bearing of Q from P', [
  ['angle below east = tan⁻¹(8/5)', {}],
  ['= 57.99...°', {}],
  ['bearing = 90° + 57.99...°', {}],
  ['= 148.0°', { weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-bearing-from-p', '### Worked example 5: bearings',
  S(520, 'A bearing from east and south distances', o.join('\n')),
  'A right-angled triangle with P at the top left, Q 5 km east and 8 km south of P, and the right angle directly east of P above Q. A north arrow at P and an arc show the bearing of Q from P, clockwise from north. The angle below east is tan⁻¹(8/5) = 57.99...°, so the bearing is 90° + 57.99...° = 148.0°.',
  'Q is 5 km east and 8 km south of P: the angle below east is tan⁻¹(8/5) = 57.99...°, so the bearing of Q from P is 90° + 57.99...° = 148.0°.')];
