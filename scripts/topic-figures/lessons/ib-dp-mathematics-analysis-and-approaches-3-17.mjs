// IB AA 3.17 planes: schematic of the notes' three forms: r = a + lambda b + mu c, and (r - a) . n = 0 giving r . n = a . n.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, arrow, rightMark, ok } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-17';
const P = [[110, 365], [500, 365], [660, 205], [270, 205]];
const A = [340, 305], bv = [100, 0], cv = [60, -60], lam = 1.6, mu = 0.8;
const R = [A[0] + lam * bv[0] + mu * cv[0], A[1] + lam * bv[1] + mu * cv[1]];
// R = A + lambda b + mu c lies inside the drawn plane (screen-space parallelogram test)
const inside = (p) => P.every((q, i) => { const r = P[(i + 1) % 4]; return (r[0] - q[0]) * (p[1] - q[1]) - (r[1] - q[1]) * (p[0] - q[0]) <= 0; });
ok(inside(A) && inside(R) && inside([A[0] + bv[0], A[1] + bv[1]]) && inside([A[0] + cv[0], A[1] + cv[1]]));
const nEnd = [A[0], A[1] - 120];
const sh = (p, q, d = 12) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [q[0] - (q[0] - p[0]) * d / L, q[1] - (q[1] - p[1]) * d / L]; };
const o = [];
o.push(`<path d="M${P.map((p) => p.join(',')).join(' L')} Z" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`);
o.push(halo(P[0][0] + 24, P[0][1] - 12, 'plane', { size: 18, weight: 700, fill: C.tealDark }));
o.push(arrow(A[0], A[1], ...sh(A, nEnd), { color: C.olive, w: 4.5, marker: 'ahO' }));
const bEnd = [A[0] + bv[0], A[1] + bv[1]], cEnd = [A[0] + cv[0], A[1] + cv[1]];
o.push(arrow(A[0], A[1], ...sh(A, bEnd), { color: C.blue, w: 4, marker: 'ah' }));
o.push(arrow(A[0], A[1], ...sh(A, cEnd), { color: C.tealDark, w: 4, marker: 'ahT' }));
o.push(arrow(A[0], A[1], ...sh(A, R, 14), { color: C.rust, w: 4, marker: 'ahR' }));
o.push(rightMark(A, [A[0], A[1] - 40], [A[0] - 40, A[1]], 14, C.ink));
o.push(dot(A[0], A[1], '#ffffff', 6), dot(R[0], R[1], '#ffffff', 6));
o.push(t(A[0] - 18, A[1] + 26, 'A', { size: 21, weight: 700, anchor: 'end' }), t(R[0] + 14, R[1] - 8, 'R', { size: 21, weight: 700 }));
o.push(halo(A[0] + 14, nEnd[1] + 12, 'n (normal)', { size: 18, weight: 700, fill: C.olive }));
o.push(halo(A[0] + 38, A[1] + 26, 'b', { size: 18, weight: 700, fill: C.blue }));
o.push(halo(cEnd[0] + 6, cEnd[1] - 8, 'c', { size: 18, weight: 700, fill: C.tealDark }));
o.push(halo(R[0] - 70, R[1] + 36, 'r − a', { size: 18, weight: 700, fill: C.rust }));
o.push(steps(60, 405, 780, 'The three forms of a plane', [
  ['Parametric vector:  r = a + λb + μc   (b, c non-parallel directions in the plane)', { size: 17 }],
  ['Scalar product:  r · n = a · n,  from (r − a) · n = 0', { size: 17 }],
  ['Cartesian:  ax + by + cz = d,  with normal (a, b, c)', { size: 17 }],
  ['A has position vector a; R has position vector r', { size: 17, fill: C.muted }],
], { size: 18 }).svg);
export const figures = [ibfig('01-plane-forms', '## What a plane needs',
  S(405 + 52 + 4 * 28 + 8 + 20, 'A plane: point, two directions and a normal', o.join('\n')),
  'A plane drawn as a tilted shaded parallelogram. From a point A in the plane, two direction vectors b and c lie in the plane, the vector r − a runs from A to another point R in the plane, and the normal n stands at right angles to the plane. Below are the parametric, scalar product and Cartesian forms of its equation.',
  'Every vector r − a lying in the plane is perpendicular to the normal n, so (r − a) · n = 0, which rearranges to r · n = a · n.')];
