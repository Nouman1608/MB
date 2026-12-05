// Cambridge IGCSE Mathematics 0580 perpendicular lines: the notes' perpendicular bisector of A(0, 2), B(4, 6): y = -x + 6.
import { edge } from './_cim-edge.mjs';
import { C, S, fig, t, plane, line, dot, halo, rightMark, steps, ck, clip } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-perpendicular-lines';
export const needles = ['A(0, 2), B(4, 6)', 'y = –x + 6'];
const A = [0, 2], B = [4, 6];
const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; ck(M[0], 2); ck(M[1], 4);
const mAB = (B[1] - A[1]) / (B[0] - A[0]); ck(mAB, 1); const mp = -1 / mAB; ck(mp, -1);
const c = M[1] - mp * M[0]; ck(c, 6);
const g = plane({ ox: 110, oy: 436, sx: 44, sy: 44, xmin: -1, xmax: 7, ymin: -1, ymax: 8, lx: 1, ly: 1, size: 15, labels: false });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(clip(X(-1), Y(8), 8 * 44, 9 * 44, line(X(-1), Y(mp * -1 + c), X(7), Y(mp * 7 + c), C.rust, 4)));
o.push(line(X(A[0]), Y(A[1]), X(B[0]), Y(B[1]), C.ink, 4));
o.push(rightMark([X(M[0]), Y(M[1])], [X(M[0] + 1), Y(M[1] + 1)], [X(M[0] + 1), Y(M[1] - 1)], 14));
o.push(edge({ X, Y, xmin: -1, xmax: 7, ymin: -1, ymax: 8 }));
o.push(dot(X(A[0]), Y(A[1]), C.mustard, 8), dot(X(B[0]), Y(B[1]), C.mustard, 8), dot(X(M[0]), Y(M[1]), C.tealLight, 8));
o.push(halo(X(A[0]) + 16, Y(A[1]) + 24, 'A(0, 2)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(B[0]) + 14, Y(B[1]) - 10, 'B(4, 6)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(M[0]) + 40, Y(M[1]) + 6, 'M(2, 4)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(5.1), Y(1.6) - 18, 'y = −x + 6', { size: 17, weight: 700, anchor: 'start', fill: C.rust }));
o.push(steps(540, 120, 330, 'Perpendicular bisector', [
  ['A(0, 2), B(4, 6)', {}],
  ['M = (2, 4)', { size: 18 }], ['gradient AB = 1', { size: 18 }], ['perpendicular gradient −1', { size: 18 }],
  ['4 = −2 + c, so c = 6', { size: 18 }],
  ['y = −x + 6', { weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-perpendicular-bisector', '## Perpendicular bisectors',
  S(545, 'Perpendicular bisector of AB', o.join('\n')),
  'A grid with A(0, 2) and B(4, 6) joined by a line. The midpoint M(2, 4) is marked, and the perpendicular bisector y = −x + 6 passes through M at a right angle to AB.',
  'Perpendicular bisector of A(0, 2) and B(4, 6): M = (2, 4), gradient AB = 1, perpendicular gradient −1, 4 = −2 + c so c = 6: y = −x + 6.')];
