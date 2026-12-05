// Cambridge IGCSE Mathematics 0580 similarity: the notes' nested triangles AD = 3, AB = 9, DE = 4, k = 3, BC = 12.
import { C, S, fig, t, poly, line, dot, halo, along, steps, ck, near, dist, parMark } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-similarity';
export const needles = ['AD = 3', 'AB = 9', 'DE = 4', 'BC = 12'];
const AD = 3, AB = 9, DE = 4;
const k = AB / AD; ck(k, 3); const BC = DE * k; ck(BC, 12);
const A = [300, 130], B = [130, 400], Cc = [130 + 12 * 25, 400];
const lerp = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
const D = lerp(A, B, AD / AB), E = lerp(A, Cc, AD / AB);
// the picture follows the numbers: DE : BC = 4 : 12, DE parallel to BC
near(dist(D, E) / dist(B, Cc), DE / BC, 1e-9); ck(D[1], E[1]);
const o = [];
o.push(poly([A, B, Cc], 'rgba(243,217,200,0.45)', C.ink, 4));
o.push(poly([A, D, E], 'rgba(181,211,207,0.7)', C.ink, 4));
o.push(line(D[0], D[1], E[0], E[1], C.ink, 4));
o.push(parMark(D, E, 1, C.rust), parMark(B, Cc, 1, C.rust));
// dimension lines on the left of AB
const off = (P, Q, d) => { const L = dist(P, Q), n = [-(Q[1] - P[1]) / L, (Q[0] - P[0]) / L]; return [[P[0] - Math.abs(n[0]) * d, P[1] + (n[1] < 0 ? -n[1] : n[1]) * 0 ], n]; };
const nrm = (P, Q) => { const L = dist(P, Q); let n = [-(Q[1] - P[1]) / L, (Q[0] - P[0]) / L]; if (n[0] > 0) n = [-n[0], -n[1]]; return n; };
const n1 = nrm(A, B);
const dim = (P, Q, d, col) => {
  const a = [P[0] + n1[0] * d, P[1] + n1[1] * d], b = [Q[0] + n1[0] * d, Q[1] + n1[1] * d];
  return line(a[0], a[1], b[0], b[1], col, 3) + line(a[0] - n1[0] * 8, a[1] - n1[1] * 8, a[0] + n1[0] * 8, a[1] + n1[1] * 8, col, 3) + line(b[0] - n1[0] * 8, b[1] - n1[1] * 8, b[0] + n1[0] * 8, b[1] + n1[1] * 8, col, 3);
};
o.push(dim(A, D, 28, C.tealDark), dim(A, B, 64, C.rust));
o.push(along([A[0] + n1[0] * 28, A[1] + n1[1] * 28], [D[0] + n1[0] * 28, D[1] + n1[1] * 28], 'AD = 3', 20, [Cc[0], Cc[1]], { size: 18, fill: C.tealDark }));
o.push(along([A[0] + n1[0] * 64, A[1] + n1[1] * 64], [B[0] + n1[0] * 64, B[1] + n1[1] * 64], 'AB = 9', 20, [Cc[0], Cc[1]], { size: 18, fill: C.rust }));
o.push(halo((D[0] + E[0]) / 2, D[1] + 66, 'DE = 4', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo((B[0] + Cc[0]) / 2, B[1] + 34, 'BC = 12', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
[[A, 'A', 0, -14], [B, 'B', -16, 20], [Cc, 'C', 16, 20], [D, 'D', 10, 30], [E, 'E', -10, 30]].forEach(([p, s, dx, dy]) => {
  o.push(dot(p[0], p[1], C.mustard, 6), halo(p[0] + dx, p[1] + dy, s, { size: 20, weight: 700, anchor: 'middle' }));
});
o.push(steps(560, 150, 310, 'DE parallel to BC', [
  ['Triangle ADE and triangle ABC', { size: 17 }],
  ['k = 9 / 3 = 3', {}],
  ['BC = 4 × 3 = 12', { weight: 700, fill: C.rust }],
  ['Use AB (whole side), not DB', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-nested-triangles', '### Worked example 2: one triangle inside another',
  S(490, 'Nested similar triangles', o.join('\n')),
  'A large triangle ABC with a line DE parallel to the base BC, D on AB and E on AC, making a small triangle ADE at the top. AD is 3, the whole side AB is 9 and DE is 4. The scale factor is 9 divided by 3, which is 3, so BC is 4 times 3, which is 12.',
  'Nested triangles with DE parallel to BC: AD = 3, AB = 9, DE = 4 give scale factor 9 ÷ 3 = 3, so BC = 4 × 3 = 12.')];
