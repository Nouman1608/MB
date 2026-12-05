// Cambridge IGCSE Mathematics 0580 transformations: the notes' centre of enlargement by calculation (k = 2, (3, 2) to (5, 1), centre (1, 3)).
import { C, S, fig, t, plane, line, dot, halo, steps, ck, conn } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-transformations';
export const needles = ['(3, 2)', '(5, 1)', '(1, 3)'];
const k = 2, P = [3, 2], Q = [5, 1];
const Cc = [(k * P[0] - Q[0]) / (k - 1), (k * P[1] - Q[1]) / (k - 1)]; ck(Cc[0], 1); ck(Cc[1], 3);
ck(Cc[0] + k * (P[0] - Cc[0]), Q[0]); ck(Cc[1] + k * (P[1] - Cc[1]), Q[1]);
const g = plane({ ox: 80, oy: 405, sx: 62, sy: 62, xmin: 0, xmax: 6, ymin: 0, ymax: 5, lx: 1, ly: 1, size: 15 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(line(X(Cc[0]), Y(Cc[1]), X(Q[0]), Y(Q[1]), C.rust, 3.5));
o.push(g.lab);
o.push(dot(X(Cc[0]), Y(Cc[1]), C.tealLight, 9), dot(X(P[0]), Y(P[1]), C.mustard, 9), dot(X(Q[0]), Y(Q[1]), C.mustard, 9));
o.push(halo(X(Cc[0]) - 6, Y(Cc[1]) - 18, 'C(1, 3)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(P[0]), Y(P[1]) - 18, 'P(3, 2)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(Q[0]), Y(Q[1]) - 18, "P'(5, 1)", { size: 17, weight: 700, anchor: 'middle' }));
o.push(steps(480, 140, 390, 'Scale factor 2', [
  ['(3, 2) maps to (5, 1)', { size: 17 }],
  ['C = (k × point − image) ÷ (k − 1)', { size: 17 }],
  ['= (2 × (3, 2) − (5, 1)) ÷ 1', { size: 17 }],
  ['= (6 − 5, 4 − 1) = (1, 3)', { weight: 700, fill: C.rust }],
  ['Check: (1, 3) + 2 × (2, −1) = (5, 1)', { size: 17, fill: C.muted }],
], { size: 19 }).svg);
export const figures = [fig('01-centre-of-enlargement', '## Enlargements',
  S(490, 'Finding the centre of enlargement', o.join('\n')),
  'A grid with the centre C at (1, 3), the point P at (3, 2) and its image P-dash at (5, 1), all on one straight line. Beside it is the working that finds the centre: (2 × (3, 2) − (5, 1)) ÷ (2 − 1) = (1, 3).',
  'An enlargement with scale factor 2 maps (3, 2) to (5, 1): C = (2 × (3, 2) − (5, 1)) ÷ (2 − 1) = (1, 3).')];
