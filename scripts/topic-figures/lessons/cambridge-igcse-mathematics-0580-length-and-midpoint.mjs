// Cambridge IGCSE Mathematics 0580 length and midpoint: the notes' length example (-2, -1) and (3, 11), length 13.
import { edge } from './_cim-edge.mjs';
import { C, S, fig, t, plane, line, dash, dot, halo, steps, rightMark, along, ck, dist } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-length-and-midpoint';
export const needles = ['(-2, -1) and (3, 11)', '13'];
const A = [-2, -1], B = [3, 11];
const dx = B[0] - A[0], dy = B[1] - A[1]; ck(dx, 5); ck(dy, 12); ck(Math.sqrt(dx * dx + dy * dy), 13); ck(25 + 144, 169);
const g = plane({ ox: 210, oy: 440, sx: 44, sy: 27, xmin: -3, xmax: 5, ymin: -3, ymax: 12, lx: 1, ly: 2, gx: 1, gy: 1, size: 15, labels: false });
const X = g.X, Y = g.Y;
const o = [g.svg];
const pA = [X(-2), Y(-1)], pB = [X(3), Y(11)], pC = [X(3), Y(-1)];
o.push(`<polygon points="${pA} ${pC} ${pB}" fill="rgba(181,211,207,0.55)" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
o.push(rightMark(pC, pA, pB, 14));
o.push(edge({ X, Y, xmin: -3, xmax: 5, ymin: -3, ymax: 12, ly: 2 }));
o.push(dot(pA[0], pA[1], C.mustard, 8), dot(pB[0], pB[1], C.mustard, 8));
o.push(halo(pA[0] - 20, pA[1] + 30, 'A(−2, −1)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(pB[0] + 14, pB[1] + 2, 'B(3, 11)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo((pA[0] + pC[0]) / 2, pC[1] + 28, '5', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo(pC[0] + 14, (pC[1] + pB[1]) / 2 + 6, '12', { size: 19, weight: 700, anchor: 'start', fill: C.tealDark }));
o.push(along(pA, pB, '13', 20, [pA[0] - 100, pB[1]], { size: 20, fill: C.rust }));
o.push(steps(480, 140, 390, 'Length: Pythagoras on a grid', [
  ['(−2, −1) and (3, 11):', {}],
  ['across 3 − (−2) = 5, up 11 − (−1) = 12', { size: 17 }],
  ['AB = √(25 + 144)', {}], ['= √169 = 13', { weight: 700, fill: C.rust }],
  ['5, 12, 13 is a Pythagorean triple.', { size: 16, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-length-on-a-grid', '## Length: Pythagoras on a grid',
  S(565, 'Length of a line segment from coordinates', o.join('\n')),
  'A right-angled triangle drawn on a grid from A(−2, −1) to B(3, 11). The horizontal side is 5, the vertical side is 12, and the length AB is the square root of 25 plus 144, which is the square root of 169, equal to 13.',
  'The length from (−2, −1) to (3, 11): across 5, up 12, so AB = √(25 + 144) = √169 = 13.')];
