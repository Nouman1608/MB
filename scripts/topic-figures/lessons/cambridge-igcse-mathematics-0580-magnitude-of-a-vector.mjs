// Cambridge IGCSE Mathematics 0580 magnitude of a vector: the notes' combination a = (2, 7), b = (-1, 3), |a - b| = 5.
import { edge } from './_cim-edge.mjs';
import { C, S, fig, t, plane, conn, dot, halo, steps, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-magnitude-of-a-vector';
export const needles = ['(2, 7)', '(−1, 3)'];
const a = [2, 7], b = [-1, 3], d = [a[0] - b[0], a[1] - b[1]];
ck(d[0], 3); ck(d[1], 4); ck(Math.hypot(d[0], d[1]), 5);
const g = plane({ ox: 170, oy: 440, sx: 56, sy: 40, xmin: -2, xmax: 4, ymin: 0, ymax: 8, lx: 1, ly: 1, size: 15, labels: false });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(conn([X(0), Y(0)], [X(a[0]), Y(a[1])], { col: C.ink, w: 4, r1: 4 }));
o.push(conn([X(0), Y(0)], [X(b[0]), Y(b[1])], { col: C.tealDark, w: 4, marker: 'ahT', r1: 4 }));
o.push(conn([X(b[0]), Y(b[1])], [X(a[0]), Y(a[1])], { col: C.rust, w: 5, marker: 'ahR', r1: 4 }));
o.push(edge({ X, Y, xmin: -2, xmax: 4, ymin: 0, ymax: 8 }));
o.push(halo(X(a[0]) + 14, Y(a[1]) - 4, 'a = (2, 7)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(b[0]) - 14, Y(b[1]) - 4, 'b', { size: 19, weight: 700, anchor: 'end', fill: C.tealDark }));
o.push(halo(X(0.7), Y(5.27) - 26, 'a − b', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(steps(520, 130, 350, 'Magnitude of a − b', [
  ['a = (2, 7),  b = (−1, 3)', {}],
  ['a − b = (3, 4)', {}],
  ['|a − b| = √(3² + 4²) = 5', { weight: 700, fill: C.rust }],
  ['(Not |a| − |b| = √53 − √10.)', { size: 16, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-combination-magnitude', '## Magnitude of a combination',
  S(500, 'Magnitude of a − b', o.join('\n')),
  'Vectors a = (2, 7) and b = (−1, 3) drawn from the origin on a grid, with the vector a − b = (3, 4) drawn from the tip of b to the tip of a. Its magnitude is the square root of 3 squared plus 4 squared, which is 5.',
  'With a = (2, 7) and b = (−1, 3): a − b = (3, 4), so |a − b| = √(3² + 4²) = 5. This is not |a| − |b| = √53 − √10.')];
