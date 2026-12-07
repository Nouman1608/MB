// IB AA 3.5: unit circle with the exact values of pi/6, pi/4, pi/3 (notes) and the point at 2*pi/3 (self-test question 1).
import { C, S, ibfig, t, line, dash, dot, halo, ck, near, arc, pol } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-5';
const s3 = Math.sqrt(3), s2 = Math.sqrt(2);
const pts = [ // angle (deg), label, exact x, exact y (numeric of the printed exact strings)
  [30, 'π/6', '(√3/2, 1/2)', s3 / 2, 0.5],
  [45, 'π/4', '(√2/2, √2/2)', s2 / 2, s2 / 2],
  [60, 'π/3', '(1/2, √3/2)', 0.5, s3 / 2],
  [120, '2π/3', '(−1/2, √3/2)', -0.5, s3 / 2],
];
for (const [a, , , ex, ey] of pts) { near(Math.cos(a * Math.PI / 180), ex, 1e-12); near(Math.sin(a * Math.PI / 180), ey, 1e-12); }
const R = 170, c = [450, 320];
const o = [];
o.push(`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
o.push(line(c[0] - R - 30, c[1], c[0] + R + 30, c[1], C.ink, 2.5), line(c[0], c[1] - R - 30, c[0], c[1] + R + 30, C.ink, 2.5));
for (const sg of [1, -1]) {
  o.push(line(c[0] + sg * R, c[1] - 8, c[0] + sg * R, c[1] + 8, C.ink, 2.5), line(c[0] - 8, c[1] - sg * R, c[0] + 8, c[1] - sg * R, C.ink, 2.5));
  o.push(halo(c[0] + sg * R + (sg === 1 ? 6 : -6), c[1] + 26, sg === 1 ? '1' : '−1', { size: 16, anchor: sg === 1 ? 'start' : 'end' }));
  o.push(halo(c[0] + 14, c[1] - sg * R + (sg === 1 ? -9 : 24), sg === 1 ? '1' : '−1', { size: 16 }));
}
for (const [a, lab, txt] of pts) {
  const p = pol(c[0], c[1], R, a);
  o.push(line(c[0], c[1], p[0], p[1], C.rust, 3));
  o.push(dot(p[0], p[1], C.mustard, 7));
  const left = a > 90;
  o.push(halo(p[0] + (left ? -14 : 14), p[1] + (a === 30 ? 10 : a === 45 ? 4 : -2), `${lab}: ${txt}`, { size: 17, weight: 700, anchor: left ? 'end' : 'start' }));
}
// quadrant sign letters (which ratios are positive), placed between radii
[[75, 'all'], [150, 'sin'], [225, 'tan'], [315, 'cos']].forEach(([a, s]) => { const p = pol(c[0], c[1], 105, a); o.push(halo(p[0], p[1] + 6, s, { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' })); });
o.push(t(c[0], 565, 'Letters inside the circle: the ratios that are positive in each quadrant (all, sin only, tan only, cos only).', { size: 15, fill: C.muted, anchor: 'middle' }));
export const figures = [ibfig('01-unit-circle-exact', '## The definitions',
  S(585, 'The unit circle: exact values', o.join('\n')),
  'The unit circle on equal axes with the points at angles pi over 6, pi over 4, pi over 3 and 2 pi over 3 labelled with their exact coordinates, and the letters all, sin, tan and cos marking which ratios are positive in each quadrant.',
  'Points (cos θ, sin θ) on the unit circle: π/6 is (√3/2, 1/2), π/4 is (√2/2, √2/2), π/3 is (1/2, √3/2), 2π/3 is (−1/2, √3/2).')];
