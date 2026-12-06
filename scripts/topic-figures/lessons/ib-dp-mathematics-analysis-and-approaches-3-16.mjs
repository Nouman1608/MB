// IB AA 3.16 vector product: the notes' reminder |v| = 2, |w| = 5, theta = pi/6 gives |v x w| = 5 = parallelogram area.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, arrow, arc, rightMark, dash, deg, poly } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-16';
const mv = 2, mw = 5, th = Math.PI / 6;
const cross = mv * mw * Math.sin(th); near(cross, 5, 1e-12);
const h = mv * Math.sin(th); ck(mw * h, cross); // base x height
const u = 80, O = [110, 235];
const W = [O[0] + mw * u, O[1]], V = [O[0] + mv * u * Math.cos(th), O[1] - mv * u * Math.sin(th)], T = [W[0] + (V[0] - O[0]), W[1] + (V[1] - O[1])];
near(O[1] - V[1], h * u, 1e-9);
const F = [V[0], O[1]];
const sh = (P, Q, d = 12) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [Q[0] - (Q[0] - P[0]) * d / L, Q[1] - (Q[1] - P[1]) * d / L]; };
const o = [];
o.push(`<path d="M${O} L${W} L${T} L${V} Z" fill="${C.cream}" stroke="${C.olive}" stroke-width="2"/>`);
o.push(arrow(O[0], O[1], ...sh(O, W), { color: C.blue, w: 4.5, marker: 'ah' }));
o.push(arrow(O[0], O[1], ...sh(O, V), { color: C.rust, w: 4.5, marker: 'ahR' }));
o.push(dash(V[0], V[1], F[0], F[1], C.ink, 2.5), rightMark(F, V, W, 14, C.ink));
o.push(arc(O[0], O[1], 50, 0, deg(th), C.tealDark, 3.5));
o.push(halo(O[0] + 62, O[1] - 8, 'θ = π/6', { size: 16, weight: 700, fill: C.tealDark }));
o.push(dot(O[0], O[1], '#ffffff', 6));
o.push(halo(V[0] - 10, V[1] - 14, 'v, |v| = 2', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(halo((O[0] + W[0]) / 2 + 60, O[1] + 30, 'w, |w| = 5', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }));
o.push(halo(F[0] + 8, (V[1] + F[1]) / 2 + 6, 'height = |v| sin θ', { size: 14, fill: C.muted }));
o.push(t((V[0] + T[0]) / 2 + 20, (V[1] + O[1]) / 2 + 40 - 40, 'Area = 5', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(steps(100, 290, 700, '|v × w| = |v||w| sin θ', [
  ['= 2 × 5 × sin(π/6) = 10 × 1/2 = 5', { size: 18 }],
  ['The parallelogram with sides v and w has area |v × w| = 5.', { size: 18 }],
  ['A triangle on the same two sides has half this area: ½|v × w|.', { size: 18, fill: C.muted }],
], { size: 19 }).svg);
export const figures = [ibfig('01-vector-product-area', '## Formulas'.replace('## Formulas', '## The geometric meaning of |v × w|'),
  S(Math.ceil(290 + 52 + 3 * 29 + 8 + 20), 'The vector product as the area of a parallelogram', o.join('\n')),
  'A parallelogram with sides v of length 2 and w of length 5 meeting at an angle of π/6, drawn to scale, with its height |v| sin θ marked by a dashed perpendicular. Its area is |v × w| = 2 × 5 × sin(π/6) = 5.',
  'With |v| = 2, |w| = 5 and θ = π/6, |v × w| = 10 × 1/2 = 5, the area of the parallelogram on v and w.')];
