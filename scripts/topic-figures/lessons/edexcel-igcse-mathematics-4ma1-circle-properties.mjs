// Edexcel IGCSE Mathematics A (4MA1) 4.6: angle at the centre is twice the angle at the circumference (notes' quick chain: 35 -> 70).
import { assert, C, svg, t, line, polyline, circle, pol, wedge, dot, note, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-circle-properties';

const deg = (r) => (r * 180) / Math.PI;
const O = [270, 330], R = 170;
const A = pol(O[0], O[1], R, 125), B = pol(O[0], O[1], R, 55), P = pol(O[0], O[1], R, 270);
const angleAt = (q, p, r) => { const u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]]; return deg(Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v)))); };
assert.ok(Math.abs(angleAt(O, A, B) - 70) < 1e-9);
assert.ok(Math.abs(angleAt(P, A, B) - 35) < 1e-9);
const dir = (q, p) => deg(Math.atan2(-(p[1] - q[1]), p[0] - q[0]));
const o = [];
o.push(circle(O[0], O[1], R, '#ffffff', C.ink, 3.5));
o.push(wedge(O[0], O[1], 52, dir(O, B), dir(O, A), C.cream, C.olive));
o.push(wedge(P[0], P[1], 72, dir(P, B), dir(P, A), C.tealLight, C.tealDark));
o.push(line(O[0], O[1], A[0], A[1], C.rust, 4), line(O[0], O[1], B[0], B[1], C.rust, 4));
o.push(line(P[0], P[1], A[0], A[1], C.tealDark, 4), line(P[0], P[1], B[0], B[1], C.tealDark, 4));
o.push(dot(A[0], A[1], C.mustard, 8), dot(B[0], B[1], C.mustard, 8), dot(P[0], P[1], C.mustard, 8), dot(O[0], O[1], C.ink, 5));
o.push(t(A[0] - 14, A[1] - 12, 'A', { size: 22, weight: 700, anchor: 'end' }), t(B[0] + 14, B[1] - 12, 'B', { size: 22, weight: 700 }));
o.push(t(P[0], P[1] + 34, 'P', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(O[0] - 14, O[1] + 26, 'O', { size: 20, weight: 700, anchor: 'end' }));
o.push(t(O[0], O[1] - 78, '70°', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(P[0], P[1] - 112, '35°', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
const n = note(520, 190, 350, [
  'Higher tier only',
  'Angle at the centre is twice',
  'the angle at the circumference.',
  ['Angle at circumference 35°', { fill: C.tealDark, weight: 700 }],
  ['gives angle at centre 70°.', { fill: C.rust, weight: 700 }],
]);
o.push(n.svg);
o.push(t(520, 190 + n.height + 34, 'Both angles stand on the same arc AB.', { size: 16, fill: C.muted }));
o.push(t(520, 190 + n.height + 58, 'Write the full theorem as your reason.', { size: 16, fill: C.muted }));
export const figures = [fig('01-angle-at-centre-twice', '## The five angle theorems (Higher tier only)',
  svg(W, 580, 'Angle at the centre and at the circumference', o.join('\n')),
  'A circle with centre O. Lines from O to points A and B make an angle of 70 degrees. Lines from point P on the circle to A and B make an angle of 35 degrees on the same arc AB.',
  'Higher tier only: the angle at the centre is twice the angle at the circumference, so an angle of 35° at the circumference gives 70° at the centre.')];
