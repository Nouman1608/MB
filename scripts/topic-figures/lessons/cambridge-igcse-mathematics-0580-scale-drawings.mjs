// Cambridge IGCSE Mathematics 0580 scale drawings: the notes' reverse bearing 070 -> 250 (north lines are parallel).
import { C, S, fig, t, line, dot, halo, arc, pol, steps, ck, near, dirAng, ok } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-scale-drawings';
export const needles = ['070', '250'];
const bear = 70, back = bear < 180 ? bear + 180 : bear - 180; ck(back, 250);
const A = [100, 385], L = 340;
const B = [A[0] + L * Math.sin(bear * Math.PI / 180), A[1] - L * Math.cos(bear * Math.PI / 180)];
// check by script: bearing of B from A, and of A from B, clockwise from north
const bearing = (P, Q) => ((90 - dirAng(P, Q)) % 360 + 360) % 360;
near(bearing(A, B), 70, 1e-6); near(bearing(B, A), 250, 1e-6);
const o = [];
const nl = (P) => line(P[0], P[1] + 40, P[0], P[1] - 150, C.muted, 3);
o.push(nl(A), nl(B));
o.push(`<polygon points="${A[0]},${A[1] - 150} ${A[0] - 8},${A[1] - 132} ${A[0] + 8},${A[1] - 132}" fill="${C.muted}"/>`);
o.push(`<polygon points="${B[0]},${B[1] - 150} ${B[0] - 8},${B[1] - 132} ${B[0] + 8},${B[1] - 132}" fill="${C.muted}"/>`);
o.push(halo(A[0], A[1] - 160, 'N', { size: 18, weight: 700, anchor: 'middle' }));
o.push(halo(B[0], B[1] - 160, 'N', { size: 18, weight: 700, anchor: 'middle' }));
o.push(line(A[0], A[1], B[0], B[1], C.ink, 4));
o.push(arc(A[0], A[1], 70, 90 - 70, 90, C.rust, 4));
o.push(arc(B[0], B[1], 56, 90 - 250 + 360, 90 + 360, C.tealDark, 4));
const pa = pol(A[0], A[1], 100, 90 - 35);
o.push(halo(pa[0] + 4, pa[1] + 4, '070°', { size: 19, weight: 700, fill: C.rust, anchor: 'start' }));
o.push(halo(B[0] - 20, B[1] + 92, '250°', { size: 19, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(dot(A[0], A[1], C.mustard, 9), dot(B[0], B[1], C.mustard, 9));
o.push(halo(A[0] - 14, A[1] + 28, 'A', { size: 22, weight: 700, anchor: 'end' }));
o.push(halo(B[0] + 16, B[1] - 8, 'B', { size: 22, weight: 700, anchor: 'start' }));
o.push(steps(540, 120, 330, 'Reverse bearing', [
  ['Bearing of B from A: 070°', { fill: C.rust, weight: 700 }],
  ['070 &lt; 180, so add 180', { size: 19 }],
  ['Bearing of A from B: 250°', { fill: C.tealDark, weight: 700 }],
  ['North lines are parallel, so the', { size: 17, fill: C.muted }],
  ['angles at each end are', { size: 17, fill: C.muted }],
  ['co-interior (add to 180°).', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-reverse-bearing', '### Why reverse bearings differ by 180°',
  S(440, 'Reverse bearings differ by 180°', o.join('\n')),
  'Two points A and B joined by a line, with a north line at each point. The bearing of B from A is 070 degrees, measured clockwise from north at A. The bearing of A from B is 250 degrees, measured clockwise from north at B.',
  'Reverse bearing: the bearing of B from A is 070°, so the bearing of A from B is 070 + 180 = 250°, because the north lines are parallel.')];
