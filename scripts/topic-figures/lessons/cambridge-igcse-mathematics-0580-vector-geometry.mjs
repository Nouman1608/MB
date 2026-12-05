// Cambridge IGCSE Mathematics 0580 vector geometry: the notes' worked reminder, OP = 3/4 a, OQ = 3/4 b, so PQ = 3/4 AB.
import { C, S, fig, t, poly, polyline, steps, ck, near, halo, parMark } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-vector-geometry';
export const needles = ['3 : 1', 'OP : PA', 'PQ', '9 : 16'];
// positions (in grid units) chosen for the picture only: a = OA, b = OB
const a = [7, 0], b = [2, 5.5], k = 3 / 4;
const sc = 50, ox = 70, oy = 400;
const px = (v) => [ox + v[0] * sc, oy - v[1] * sc];
const O = px([0, 0]), A = px(a), B = px(b);
const P = px([k * a[0], k * a[1]]), Q = px([k * b[0], k * b[1]]);
// PQ = k (b - a) = k AB, recomputed from pixels
near((Q[0] - P[0]) / (B[0] - A[0]), k, 1e-9); near((Q[1] - P[1]) / (B[1] - A[1]), k, 1e-9);
near(k * k, 9 / 16, 1e-12);
ck(3 + 1, 4);
const o = [];
o.push(poly([O, A, B], '#ffffff', C.ink, 3));
o.push(poly([O, P, Q], C.tealLight, C.tealDark, 4));
o.push(polyline([P, Q], C.rust, 5));
o.push(polyline([A, B], C.rust, 5));
o.push(parMark(P, Q, 1, C.rust));
o.push(parMark(A, B, 1, C.rust));
for (const [pt, c] of [[O, C.ink], [A, C.ink], [B, C.ink], [P, C.tealDark], [Q, C.tealDark]]) o.push(`<circle cx="${pt[0]}" cy="${pt[1]}" r="7" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
o.push(halo(O[0] - 12, O[1] + 26, 'O', { size: 20, anchor: 'end' }));
o.push(halo(A[0] + 8, A[1] + 28, 'A', { size: 20, anchor: 'start' }));
o.push(halo(B[0] + 14, B[1] - 6, 'B', { size: 20, anchor: 'start' }));
o.push(halo(P[0] + 4, P[1] + 28, 'P', { size: 20, anchor: 'middle' }));
o.push(halo(Q[0] - 14, Q[1] + 4, 'Q', { size: 20, anchor: 'end' }));
o.push(halo(O[0] + (P[0] - O[0]) / 2, O[1] + 28, 'a', { size: 20, anchor: 'middle', fill: C.tealDark }));
o.push(halo(O[0] + (B[0] - O[0]) / 2 - 24, O[1] + (B[1] - O[1]) / 2, 'b', { size: 20, anchor: 'end', fill: C.tealDark }));
o.push(steps(520, 110, 360, 'OP : PA = OQ : QB = 3 : 1', [
  ['OP = ¾a,  OQ = ¾b', {}],
  ['PQ = ¾b − ¾a = ¾(b − a)', {}],
  ['PQ = ¾ AB: parallel to AB', { weight: 700, fill: C.rust }],
  ['Similar triangles OPQ, OAB:', { size: 18, fill: C.muted }],
  ['lengths 3 : 4, areas 9 : 16', { size: 18, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-pq-parallel-to-ab', '## Points that divide a line in a ratio',
  S(450, 'PQ is parallel to AB', o.join('\n')),
  'Triangle OAB with OA = a and OB = b. Point P lies on OA with OP : PA = 3 : 1 and point Q lies on OB with OQ : QB = 3 : 1. PQ is parallel to AB and three quarters as long, so triangles OPQ and OAB are similar with length ratio 3 : 4 and area ratio 9 : 16.',
  'OP = ¾a and OQ = ¾b, so PQ = ¾(b − a) = ¾ AB: parallel to AB, with length ratio 3 : 4 and area ratio 9 : 16.')];
