// IB AA 3.13 scalar product: the notes' example v = (2,2,1), w = (4,0,-3), drawn to scale in the plane containing both.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, arrow, arc, rightMark, dash, deg } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-13';
const v = [2, 2, 1], w = [4, 0, -3];
const dotp = v[0] * w[0] + v[1] * w[1] + v[2] * w[2], mv = Math.hypot(...v), mw = Math.hypot(...w);
ck(dotp, 5); ck(mv, 3); ck(mw, 5);
const cosT = dotp / (mv * mw); near(cosT, 1 / 3, 1e-12);
const th = Math.acos(cosT); near(deg(th), 70.5, 0.05);
const proj = mv * cosT; ck(proj, 1); // |v| cos(theta) = 1 = (v.w)/|w|
const u = 64, O = [90, 440];
const W = [O[0] + mw * u, O[1]], V = [O[0] + mv * u * Math.cos(th), O[1] - mv * u * Math.sin(th)], F = [O[0] + proj * u, O[1]];
near(Math.hypot(V[0] - O[0], V[1] - O[1]), 3 * u, 1e-9); near(Math.hypot(W[0] - O[0], W[1] - O[1]), 5 * u, 1e-9);
const sh = (P, Q, d = 12) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [Q[0] - (Q[0] - P[0]) * d / L, Q[1] - (Q[1] - P[1]) * d / L]; };
const o = [];
o.push(arrow(O[0], O[1], W[0], W[1], { color: C.blue, w: 4.5, marker: 'ah' }));
o.push(arrow(O[0], O[1], V[0], V[1], { color: C.rust, w: 4.5, marker: 'ahR' }));
o.push(dash(V[0], V[1], F[0], F[1], C.muted, 2.5), rightMark(F, V, [F[0] + 1, F[1]], 14, C.ink));
o.push(arc(O[0], O[1], 58, 0, deg(th), C.tealDark, 3.5));
o.push(halo(O[0] + 90, O[1] - 36, 'θ ≈ 70.5°', { size: 18, weight: 700, fill: C.tealDark }));
o.push(dot(O[0], O[1], '#ffffff', 7));
o.push(t(O[0] - 14, O[1] + 28, 'O', { size: 22, weight: 700, anchor: 'end' }));
o.push(halo(V[0] - 12, V[1] - 8, 'v, length 3', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(halo((O[0] + W[0]) / 2 + 40, O[1] + 34, 'w, length 5', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }));
o.push(halo(V[0] + 12, (V[1] + F[1]) / 2 + 6, '|v| cos θ = 1', { size: 16, weight: 700, fill: C.muted }));
o.push(steps(540, 125, 340, 'v = (2, 2, 1), w = (4, 0, −3)', [
  ['v · w = 8 + 0 − 3 = 5', { size: 17 }], ['|v| = 3, |w| = 5', { size: 17 }],
  ['cos θ = 5/(3 × 5) = 1/3', { size: 17 }], ['θ = 70.5°', { size: 18, weight: 700, fill: C.tealDark }],
  ['v · w > 0, so θ is acute', { size: 17, fill: C.muted }],
], { size: 17 }).svg);
export const figures = [ibfig('01-angle-between', '## Two definitions that agree',
  S(520, 'The angle between v = (2, 2, 1) and w = (4, 0, −3)', o.join('\n')),
  'The vectors v of length 3 and w of length 5 drawn to scale from a common point in the plane containing both, with an angle of about 70.5 degrees between them and the perpendicular from the tip of v onto w. The working shows v · w = 5 and cos θ = 1/3.',
  'v = (2, 2, 1) and w = (4, 0, −3): v · w = 5, |v| = 3, |w| = 5, so cos θ = 1/3 and θ = 70.5°. Drawn to scale in the plane of the two vectors.')];
