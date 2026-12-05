// Cambridge IGCSE Mathematics 0580 exact trigonometric values: the notes' two triangles (1, 1, sqrt2) and (1, sqrt3, 2).
import { C, S, fig, t, poly, rightMark, angMark, angAt, dist, mid, halo, label, near, ck, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-exact-trigonometric-values';
export const needles = ['1, 1, √2', '1, √3, 2'];
const u = 130; // px per unit length
const o = [];
// 45 degree triangle: legs 1, hypotenuse sqrt(2); right angle at bottom-left
const a0 = [150, 320], a1 = [150 + u, 320], a2 = [150, 320 - u];
near(dist(a0, a1) / u, 1, 1e-9); near(dist(a0, a2) / u, 1, 1e-9); near(dist(a1, a2) / u, Math.SQRT2, 1e-9);
near(angAt(a1, a0, a2), 45, 1e-6); near(angAt(a2, a0, a1), 45, 1e-6);
o.push(poly([a0, a1, a2], C.tealLight, C.ink, 4), rightMark(a0, a1, a2, 18));
const m1 = angMark(a1, a0, a2, 34, 66, C.rust), m2 = angMark(a2, a0, a1, 34, 66, C.rust);
o.push(m1.svg, m2.svg);
o.push(label(m1.mid[0] - 4, m1.mid[1], '45°', { size: 18, fill: C.rust }), label(m2.mid[0] + 4, m2.mid[1] + 8, '45°', { size: 18, fill: C.rust }));
o.push(t(mid(a0, a1)[0], a0[1] + 32, '1', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(a0[0] - 20, mid(a0, a2)[1] + 8, '1', { size: 22, weight: 700, anchor: 'end' }));
o.push(halo(mid(a1, a2)[0] + 17, mid(a1, a2)[1] - 17 + 8, '√2', { size: 22, weight: 700, anchor: 'middle' }));
// half-equilateral: short side 1 opposite 30, long side sqrt3 opposite 60, hypotenuse 2; right angle bottom-left
const b0 = [480, 320], b1 = [480 + Math.sqrt(3) * u, 320], b2 = [480, 320 - u];
near(dist(b0, b2) / u, 1, 1e-9); near(dist(b0, b1) / u, Math.sqrt(3), 1e-9); near(dist(b1, b2) / u, 2, 1e-9);
near(angAt(b1, b0, b2), 30, 1e-6); near(angAt(b2, b0, b1), 60, 1e-6);
o.push(poly([b0, b1, b2], C.cream, C.ink, 4), rightMark(b0, b1, b2, 18));
const n1 = angMark(b1, b0, b2, 52, 84, C.rust), n2 = angMark(b2, b0, b1, 36, 66, C.rust);
o.push(n1.svg, n2.svg);
o.push(label(n1.mid[0] - 2, n1.mid[1] + 2, '30°', { size: 18, fill: C.rust }), label(n2.mid[0] + 2, n2.mid[1] + 8, '60°', { size: 18, fill: C.rust }));
o.push(t(mid(b0, b1)[0], b0[1] + 32, '√3', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(b0[0] - 20, mid(b0, b2)[1] + 8, '1', { size: 22, weight: 700, anchor: 'end' }));
o.push(halo(mid(b1, b2)[0] + 12, mid(b1, b2)[1] - 21 + 8, '2', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(a0[0] + 65, 128, '45° triangle', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(a0[0] + 65, 154, 'sides 1, 1, √2', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(t(b0[0] + 112, 128, 'half-equilateral triangle', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(b0[0] + 112, 154, 'sides 1, √3, 2', { size: 18, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-two-exact-triangles', '## Two triangles in one diagram',
  S(420, 'The two triangles behind the exact values', o.join('\n')),
  'Two right-angled triangles drawn to scale. The 45 degree triangle has sides 1, 1 and root 2. The half-equilateral triangle has sides 1, root 3 and 2, with 1 opposite 30 degrees, root 3 opposite 60 degrees and 2 the hypotenuse.',
  'The 45° triangle (sides 1, 1, √2) and the half-equilateral triangle (sides 1, √3, 2: 1 opposite 30°, √3 opposite 60°, 2 the hypotenuse).')];
