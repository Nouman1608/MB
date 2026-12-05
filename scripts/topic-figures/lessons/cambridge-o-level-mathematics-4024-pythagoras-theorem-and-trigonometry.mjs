// Cambridge O Level Mathematics 4024 Pythagoras and trigonometry in 3D: cuboid 8 x 6 x 5 (notes table: base diagonal 10, space diagonal 11.2, angle 26.6).
import { assert, C, svg, panel, t, line, dash, poly, wedge, rightMark, W, fig, near, deg, dist } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-pythagoras-theorem-and-trigonometry';
export const notesAfter = '## Typical results';
export const needles = ['8 × 6 × 5', '26.6'];

const [l, w, h] = [8, 6, 5];
const base = Math.hypot(l, w), space = Math.hypot(l, w, h), ang = deg(Math.atan(h / base));
assert.equal(base, 10); assert.equal(+space.toFixed(1), 11.2); assert.equal(+ang.toFixed(1), 26.6);
const s = 30, d = [0.5 * w * s * Math.cos(Math.PI / 4), -0.5 * w * s * Math.sin(Math.PI / 4)];
const A = [80, 470], B = [A[0] + l * s, A[1]], Cc = [B[0], B[1] - h * s], D = [A[0], A[1] - h * s];
const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
const E = add(A, d), F = add(B, d), G = add(Cc, d), H = add(D, d);
const o = [];
o.push(poly([D, Cc, G, H], '#e8efee', C.ink, 3));
o.push(poly([B, F, G, Cc], '#dce6e4', C.ink, 3));
o.push(poly([A, B, Cc, D], C.tealLight, C.ink, 3.5));
o.push(dash(A[0], A[1], E[0], E[1], C.ink, 2.5)); o.push(dash(E[0], E[1], F[0], F[1], C.ink, 2.5)); o.push(dash(E[0], E[1], H[0], H[1], C.ink, 2.5));
o.push(line(A[0], A[1], F[0], F[1], C.rust, 4));
o.push(line(A[0], A[1], G[0], G[1], C.blue, 4));
o.push(line(F[0], F[1], G[0], G[1], C.ink, 3));
o.push(t((A[0] + B[0]) / 2, A[1] + 32, '8', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(D[0] - 14, (A[1] + D[1]) / 2 + 8, '5', { size: 22, weight: 700, anchor: 'end' }));
o.push(t((B[0] + F[0]) / 2 + 12, (B[1] + F[1]) / 2 + 26, '6', { size: 22, weight: 700 }));
o.push(t((A[0] + F[0]) / 2 + 4, (A[1] + F[1]) / 2 + 28, '10', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' }));
o.push(t((A[0] + G[0]) / 2 - 24, (A[1] + G[1]) / 2 - 10, '11.2', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
// flat right-angled triangle, drawn to scale: base diagonal 10 and height 5
const s2 = 28, P = [520, 470], Q = [P[0] + base * s2, P[1]], R = [Q[0], Q[1] - h * s2];
assert.ok(near(dist(P, R) / s2, space));
o.push(poly([P, Q, R], C.cream, C.olive, 4));
o.push(rightMark(Q, [-1, 0], [0, -1], 18, C.ink));
o.push(wedge(P[0], P[1], 62, 0, ang, '#cfdcf0', C.blue));
o.push(t(P[0] + 74, P[1] - 9, '26.6°', { size: 17, weight: 700, fill: C.blue }));
o.push(t((P[0] + Q[0]) / 2, P[1] + 32, '10', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(Q[0] + 14, (Q[1] + R[1]) / 2 + 8, '5', { size: 22, weight: 700 }));
o.push(t((P[0] + R[0]) / 2 - 8, (P[1] + R[1]) / 2 - 22, '11.2', { size: 22, weight: 700, anchor: 'end', fill: C.blue }));
o.push(panel(60, 540, 780, 150));
o.push(t(84, 580, 'Cuboid 8 × 6 × 5   (the solid is not drawn to scale; the triangle is)', { size: 18, weight: 700 }));
o.push(t(84, 618, 'Base diagonal = √(8² + 6²) = 10 (red).   Space diagonal = √(8² + 6² + 5²) = 11.2 (blue).', { size: 18 }));
o.push(t(84, 656, 'Angle between the space diagonal and the base: tan⁻¹(5 ÷ 10) = 26.6°', { size: 20, weight: 700, fill: C.tealDark }));
export const figures = [fig('01-cuboid-diagonals', '## The key method',
  svg(W, 720, 'Diagonals of a cuboid', o.join('\n'), 'Find a right-angled triangle that contains the line or angle'),
  'A cuboid 8 by 6 by 5 with its base diagonal of 10 in red and its space diagonal of 11.2 in blue. A flat right-angled triangle beside it has sides 10 and 5 and hypotenuse 11.2, with the angle between the space diagonal and the base marked as 26.6 degrees.',
  'Cuboid 8 × 6 × 5: base diagonal √(8² + 6²) = 10, space diagonal √(8² + 6² + 5²) = 11.2, and the angle between the space diagonal and the base is 26.6°.')];
