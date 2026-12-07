// IB AA 3.12 vectors: the notes' midpoint result OM = a + 1/2(b - a) = 1/2(a + b) in triangle OAB.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, arrow, tick, mid } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-12';
const O = [90, 440], A = [200, 190], B = [540, 400];
// vector check with these screen coordinates as a model: M = A + 1/2 (B - A) = 1/2 (A + B)
const M1 = [A[0] + 0.5 * (B[0] - A[0]), A[1] + 0.5 * (B[1] - A[1])], M2 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
ck(M1[0], M2[0]); ck(M1[1], M2[1]);
const M = M2;
const o = [];
const sh = (P, Q, d = 14) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [Q[0] - (Q[0] - P[0]) * d / L, Q[1] - (Q[1] - P[1]) * d / L]; };
o.push(`<path d="M${O} L${A} L${B} Z" fill="#eef5f4" stroke="none"/>`);
o.push(arrow(O[0], O[1], ...sh(O, A), { color: C.tealDark, w: 4, marker: 'ahT' }));
o.push(arrow(O[0], O[1], ...sh(O, B), { color: C.blue, w: 4, marker: 'ah' }));
o.push(arrow(A[0], A[1], ...sh(A, B), { color: C.rust, w: 4, marker: 'ahR' }));
o.push(arrow(O[0], O[1], ...sh(O, M, 12), { color: C.olive, w: 4, marker: 'ahO', dash: '10 6' }));
o.push(dot(O[0], O[1], '#ffffff', 7), dot(A[0], A[1], '#ffffff', 7), dot(B[0], B[1], '#ffffff', 7), dot(M[0], M[1], C.mustard, 8));
// equal-length ticks on AM and MB
o.push(tick(A, M, 1, C.ink), tick(M, B, 1, C.ink));
o.push(t(O[0] - 16, O[1] + 28, 'O', { size: 22, weight: 700, anchor: 'end' }), t(A[0] - 14, A[1] - 8, 'A', { size: 22, weight: 700, anchor: 'end' }), t(B[0] + 16, B[1] + 8, 'B', { size: 22, weight: 700 }), t(M[0] + 16, M[1] - 10, 'M', { size: 22, weight: 700 }));
o.push(halo(112, 300, 'a = OA', { size: 18, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(halo(300, 466, 'b = OB', { size: 18, weight: 700, fill: C.blue }));
o.push(halo(M[0] - 20, 250, 'AB = b − a', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
o.push(halo(320, 345, 'OM', { size: 18, weight: 700, fill: C.olive, anchor: 'middle' }));
o.push(steps(610, 130, 270, 'M = midpoint of AB', [
  ['AB = b − a', { size: 18 }], ['OM = a + ½(b − a)', { size: 18 }], ['OM = ½(a + b)', { size: 19, weight: 700, fill: C.olive }],
], { size: 18 }).svg);
export const figures = [ibfig('01-midpoint-vector', '### Example 5: a point dividing a segment',
  S(500, 'Position vector of the midpoint M of AB', o.join('\n')),
  'Triangle OAB with OA = a and OB = b drawn as arrows from O, and AB = b − a drawn from A to B. M is the midpoint of AB, marked with equal tick marks, and a dashed arrow from O to M shows OM = a + ½(b − a) = ½(a + b).',
  'In triangle OAB with OA = a and OB = b, the midpoint M of AB has OM = a + ½(b − a) = ½(a + b).')];
