// Cambridge IGCSE Mathematics 0580 vectors in two dimensions: the notes' drone journey (4, 1), (-2, 3), (5, -6) with resultant (7, -2).
import { C, S, fig, t, steps, ck, near, halo } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-vectors-in-two-dimensions';
export const needles = ['(4, 1)', '(−2, 3)', '(5, −6)', '(7, −2)', '(−7, 2)'];
const v1 = [4, 1], v2 = [-2, 3], v3 = [5, -6];
const R = [v1[0] + v2[0] + v3[0], v1[1] + v2[1] + v3[1]];
ck(R[0], 7); ck(R[1], -2);
const p0 = [0, 0], p1 = [v1[0], v1[1]], p2 = [p1[0] + v2[0], p1[1] + v2[1]], p3 = [p2[0] + v3[0], p2[1] + v3[1]];
ck(p3[0], R[0]); ck(p3[1], R[1]);
const sc = 42, X = (x) => 120 + x * sc, Y = (y) => 300 - y * sc;
const o = [];
// plain unit grid (vectors do not depend on where the drone starts, so no axes are drawn)
for (let x = -0.5; x <= 7.5; x += 1) o.push(`<line x1="${X(x)}" y1="${Y(-2.5)}" x2="${X(x)}" y2="${Y(4.5)}" stroke="#d9e2e1" stroke-width="1.5"/>`);
for (let y = -2.5; y <= 4.5; y += 1) o.push(`<line x1="${X(-0.5)}" y1="${Y(y)}" x2="${X(7.5)}" y2="${Y(y)}" stroke="#d9e2e1" stroke-width="1.5"/>`);
const ar = (a, b, col, w = 4.5, g0 = 0.2, g1 = 0.3, sh = 0) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
  const A = [a[0] + ux * g0 + uy * sh, a[1] + uy * g0 - ux * sh], B = [b[0] - ux * g1 + uy * sh, b[1] - uy * g1 - ux * sh]; // sh: sideways shift (right of travel), layout only
  return `<line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(B[0])}" y2="${Y(B[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" marker-end="url(#ah)"/>`;
};
// label beside a segment: midpoint plus a perpendicular offset (in grid units); side = +1 left of travel, -1 right
const side = (a, b, off, sd) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(a[0] + b[0]) / 2 + sd * (-(b[1] - a[1]) / d) * off, (a[1] + b[1]) / 2 + sd * ((b[0] - a[0]) / d) * off]; };
o.push(ar(p0, p1, C.tealDark, 4.5, 0.2, 0.3), ar(p1, p2, C.olive, 4.5, 0.2, 0.3), ar(p2, p3, C.ink, 4.5, 0.15, 0.45, -0.3), ar(p0, p3, C.rust, 5, 0.25, 0.85));
for (const p of [p0, p1, p2, p3]) o.push(`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
const L1 = side(p0, p1, 0.6, 1), L2 = side(p1, p2, 0.75, 1), L3 = side(p2, p3, 1.0, 1), LR = side(p0, p3, 0.65, -1);
o.push(halo(X(L1[0]), Y(L1[1]) + 6, '(4, 1)', { size: 17, anchor: 'middle', fill: C.tealDark }));
o.push(halo(X(L2[0]), Y(L2[1]) + 6, '(−2, 3)', { size: 17, anchor: 'middle', fill: C.olive }));
o.push(halo(X(L3[0]), Y(L3[1]) + 6, '(5, −6)', { size: 17, anchor: 'start' }));
o.push(halo(X(LR[0]), Y(LR[1]) + 6, '(7, −2)', { size: 17, anchor: 'middle', fill: C.rust }));
o.push(halo(X(0) - 12, Y(0) + 26, 'start', { size: 16, anchor: 'end', fill: C.muted }));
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
