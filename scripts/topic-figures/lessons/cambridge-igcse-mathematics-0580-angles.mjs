// Cambridge IGCSE Mathematics 0580 angles: the notes' worked reminder, AB parallel to CD, angle BPQ = 64 so angle PQD = 180 - 64 = 116 (co-interior).
import { C, S, fig, t, line, dot, halo, steps, ck, near, angAt, angMark, parMark, rad } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-angles';
export const needles = ['co-interior', '64°', '116°'];
const yA = 150, yC = 330, xl = 70, xr = 490;
const P = [250, yA];
const dx = (yC - yA) / Math.tan(rad(64));
const Q = [P[0] + dx, yC];
const B = [xr, yA], D = [xr, yC], A = [xl, yA], Cc = [xl, yC];
near(angAt(P, B, Q), 64, 1e-6); near(angAt(Q, P, D), 116, 1e-6); ck(64 + 116, 180);
const u = [(Q[0] - P[0]) / (yC - yA), 1]; // x change per unit y along the transversal
const T = [P[0] - u[0] * 60, yA - 60], U = [Q[0] + u[0] * 60, yC + 60];
const o = [];
o.push(line(xl, yA, xr, yA, C.ink, 4), line(xl, yC, xr, yC, C.ink, 4));
o.push(line(T[0], T[1], U[0], U[1], C.tealDark, 4));
o.push(parMark([xl + 40, yA], [xl + 110, yA], 1, C.ink), parMark([xl + 40, yC], [xl + 110, yC], 1, C.ink));
const m1 = angMark(P, B, Q, 38, 70, C.rust, '#f7e3d6');
const m2 = angMark(Q, P, D, 38, 64, C.olive, '#eee7c0');
o.push(m1.svg, m2.svg);
o.push(halo(m1.mid[0], m1.mid[1] + 6, '64°', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' }));
o.push(halo(m2.mid[0], m2.mid[1] + 6, '116°', { size: 20, weight: 700, fill: C.olive, anchor: 'middle' }));
o.push(dot(P[0], P[1], C.mustard, 6), dot(Q[0], Q[1], C.mustard, 6));
const L = (x, y, s) => halo(x, y, s, { size: 22, weight: 700, anchor: 'middle' });
o.push(L(A[0] - 6, yA - 14, 'A'), L(B[0] + 6, yA - 14, 'B'), L(Cc[0] - 6, yC + 30, 'C'), L(D[0] + 6, yC + 30, 'D'));
o.push(L(P[0] - 30, P[1] - 14, 'P'), L(Q[0] - 26, Q[1] + 30, 'Q'));
o.push(steps(540, 130, 340, 'Co-interior angles', [
  ['AB parallel to CD', {}],
  ['angle BPQ = 64°', {}],
  ['same side of PQ, between the lines', { size: 16, fill: C.muted }],
  ['angle PQD = 180° − 64° = 116°', { weight: 700, fill: C.olive }],
  ['co-interior angles sum to 180°', { size: 16, fill: C.muted }],
], { size: 18 }).svg);
export const figures = [fig('01-co-interior-reminder', '## Angles in parallel lines',
  S(470, 'Parallel lines: a worked reminder', o.join('\n')),
  'Two parallel lines AB and CD cut by a transversal PQ, with P on AB and Q on CD and B and D on the same side of PQ. Angle BPQ is 64 degrees and angle PQD is 116 degrees, because co-interior angles sum to 180 degrees.',
  'AB is parallel to CD and angle BPQ = 64°, so angle PQD = 180° − 64° = 116° (co-interior angles sum to 180°).')];
