// Cambridge IGCSE Mathematics 0580 2.? coordinates: the notes' triangle J(0, 0), K(6, 0), L(2, 5), area 15.
import { C, S, fig, t, plane, poly, dash, rightMark, dot, halo, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-coordinates';
export const needles = ['J(0, 0), K(6, 0), L(2, 5)', '15 square units'];
const J = [0, 0], K = [6, 0], L = [2, 5];
const base = K[0] - J[0], height = L[1] - J[1]; ck(base, 6); ck(height, 5); ck(0.5 * base * height, 15);
const g = plane({ ox: 90, oy: 440, sx: 56, sy: 52, xmin: -1, xmax: 7, ymin: -1, ymax: 6, lx: 1, ly: 1 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(poly([[X(0), Y(0)], [X(6), Y(0)], [X(2), Y(5)]], 'rgba(181,211,207,0.65)', C.ink, 4));
o.push(dash(X(2), Y(5), X(2), Y(0), C.rust, 3));
o.push(rightMark([X(2), Y(0)], [X(2) + 10, Y(0)], [X(2), Y(0) - 10], 14));
[J, K, L].forEach((p) => o.push(dot(X(p[0]), Y(p[1]), C.mustard, 8)));
o.push(g.lab);
o.push(halo(X(0) - 8, Y(0) - 12, 'J(0, 0)', { size: 19, weight: 700, anchor: 'end' }));
o.push(halo(X(6) + 6, Y(0) - 14, 'K(6, 0)', { size: 19, weight: 700, anchor: 'start' }));
o.push(halo(X(2) + 12, Y(5) - 6, 'L(2, 5)', { size: 19, weight: 700, anchor: 'start' }));
o.push(halo(X(2) + 12, Y(2.5) + 6, 'height = 5', { size: 19, weight: 700, fill: C.rust }));
o.push(halo(X(4.2), Y(0) + 48, 'base JK = 6', { size: 19, weight: 700, anchor: 'middle' }));
o.push(steps(560, 170, 310, 'Triangle JKL', [
  'Base JK = 6', 'Height = 5', ['(L is 5 above the x-axis)', { size: 15, fill: C.muted }], ['Area = ½ × 6 × 5', { weight: 700 }], ['= 15 square units', { weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [fig('01-triangle-area-coordinates', '## Areas from coordinates',
  S(540, 'Area of a triangle from coordinates', o.join('\n')),
  'A coordinate grid with triangle J(0, 0), K(6, 0) and L(2, 5). The base JK along the x-axis is 6, the perpendicular height from L is 5, so the area is a half times 6 times 5, which is 15 square units.',
  'Triangle J(0, 0), K(6, 0), L(2, 5): base JK = 6, height = 5, area = ½ × 6 × 5 = 15 square units.')];
