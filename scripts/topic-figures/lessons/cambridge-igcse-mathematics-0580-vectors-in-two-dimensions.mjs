// Cambridge IGCSE Mathematics 0580 vectors in two dimensions: the notes' drone journey (4, 1), (-2, 3), (5, -6) with resultant (7, -2).
import { C, S, fig, t, plane, steps, ck, near, halo } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-vectors-in-two-dimensions';
export const needles = ['(4, 1)', '(−2, 3)', '(5, −6)', '(7, −2)', '(−7, 2)'];
const v1 = [4, 1], v2 = [-2, 3], v3 = [5, -6];
const R = [v1[0] + v2[0] + v3[0], v1[1] + v2[1] + v3[1]];
ck(R[0], 7); ck(R[1], -2);
const p0 = [0, 0], p1 = [v1[0], v1[1]], p2 = [p1[0] + v2[0], p1[1] + v2[1]], p3 = [p2[0] + v3[0], p2[1] + v3[1]];
ck(p3[0], R[0]); ck(p3[1], R[1]);
const g = plane({ ox: 114, oy: 320, sx: 44, sy: 40, xmin: -1, xmax: 8, ymin: -3, ymax: 5, lx: 1, ly: 1, gx: 1, gy: 1, size: 15 });
const X = g.X, Y = g.Y;
const ar = (a, b, col, w = 4.5) => `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" marker-end="url(#ah)"/>`;
const o = [g.svg];
o.push(ar(p0, [p1[0] - 0.12, p1[1] - 0.03], C.tealDark));
o.push(ar(p1, [p2[0] + 0.07, p2[1] - 0.1], C.olive));
o.push(ar(p2, [p3[0] - 0.07, p3[1] + 0.1], C.ink));
o.push(ar(p0, [p3[0] - 0.14, p3[1] + 0.04], C.rust, 5));
o.push(g.lab);
for (const p of [p0, p1, p2, p3]) o.push(`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
o.push(halo(X(1.3), Y(1.15), '(4, 1)', { size: 17, anchor: 'middle', fill: C.tealDark }));
o.push(halo(X(3.45), Y(2.9), '(−2, 3)', { size: 17, anchor: 'start', fill: C.olive }));
o.push(halo(X(5.0), Y(1.9), '(5, −6)', { size: 17, anchor: 'start' }));
o.push(halo(X(3.2), Y(-1.85), '(7, −2)', { size: 17, anchor: 'middle', fill: C.rust }));
o.push(steps(520, 110, 360, 'A drone flies three stages', [
  ['(4, 1), then (−2, 3), then (5, −6)', { size: 18 }],
  ['Resultant:', {}],
  ['(4 − 2 + 5, 1 + 3 − 6)', {}],
  ['= (7, −2)', { weight: 700, fill: C.rust }],
  ['Back to the start: (−7, 2)', { size: 18, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-drone-journey', '## Adding vectors: journeys',
  S(470, 'A journey and its resultant', o.join('\n')),
  'A grid with a path from the origin. The drone flies (4, 1) to the point (4, 1), then (−2, 3) to (2, 4), then (5, −6) to (7, −2). A single arrow from the origin to (7, −2) shows the resultant (7, −2). The vector straight back to the start is (−7, 2).',
  'A drone flies (4, 1), then (−2, 3), then (5, −6): the resultant is (7, −2) and the vector straight back is (−7, 2).')];
