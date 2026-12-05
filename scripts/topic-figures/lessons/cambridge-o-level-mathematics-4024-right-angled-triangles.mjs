// Cambridge O Level Mathematics 4024 right-angled triangles: tan θ = 5/12 gives θ = 22.6° (notes "finding an angle" box).
import { assert, C, svg, panel, t, poly, rightMark, arc, pol, rad, deg, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-right-angled-triangles';
export const notesAfter = '## Method box: finding an angle';
export const needles = ['5/12', '22.6'];

const theta = deg(Math.atan(5 / 12)); assert.equal(theta.toFixed(1), '22.6');
const s = 36, A = [80, 340], B = [A[0] + 12 * s, 340], Cc = [B[0], 340 - 5 * s];
assert.ok(near(deg(Math.atan2(A[1] - Cc[1], Cc[0] - A[0])), theta, 1e-9));
const o = [];
o.push(poly([A, B, Cc], C.cream, C.olive, 4));
o.push(rightMark(B, [-1, 0], [0, -1], 20));
o.push(arc(A[0], A[1], 62, 0, theta, C.blue, 3.5));
o.push(t(A[0] + 82, A[1] - 10, 'θ', { size: 24, weight: 700, fill: C.blue }));
o.push(t(B[0] + 16, (B[1] + Cc[1]) / 2 + 8, 'O = 5', { size: 22, weight: 700, fill: C.rust }));
o.push(t((A[0] + B[0]) / 2, A[1] + 36, 'A = 12', { size: 22, weight: 700, fill: C.tealDark, anchor: 'middle' }));
o.push(t((A[0] + B[0]) / 2 - 14, (A[1] + Cc[1]) / 2 - 8, 'H', { size: 22, weight: 700, fill: C.blue, anchor: 'end' }));
o.push(panel(60, 430, 780, 200));
o.push(t(90, 475, 'Finding an angle from two known sides', { size: 22, weight: 700 }));
o.push(t(90, 518, 'tan θ = O ÷ A = 5/12', { size: 22 }));
o.push(t(90, 558, 'θ = tan⁻¹(5/12) = 22.6°  (1 decimal place)', { size: 22, weight: 700, fill: C.tealDark }));
o.push(t(90, 598, 'SOH CAH TOA: sin θ = O/H, cos θ = A/H, tan θ = O/A. The triangle is drawn to scale.', { size: 19, fill: C.muted }));
export const figures = [fig('01-finding-an-angle', '## Finding an angle',
  svg(W, 660, 'Finding an angle with tangent', o.join('\n'), 'O = opposite, A = adjacent, H = hypotenuse'),
  'A right-angled triangle drawn to scale with opposite side 5 and adjacent side 12. The angle theta at the left is marked. Working shows tan theta equals 5 over 12, so theta is the inverse tangent of 5 over 12, which is 22.6 degrees.',
  'tan θ = 5/12 gives θ = tan⁻¹(5/12) = 22.6° to 1 decimal place; O is the opposite side, A the adjacent side and H the hypotenuse.')];
