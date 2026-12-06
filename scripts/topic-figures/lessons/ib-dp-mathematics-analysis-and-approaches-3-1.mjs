// IB AA 3.1: the notes' self-test cuboid 2 cm by 3 cm by 6 cm (space diagonal 7 cm, angle 59.0 degrees with the base).
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, arc, rightMark, deg } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-1';
const a = 3, b = 2, h = 6; // width, depth, height in cm
const base = Math.hypot(a, b), space = Math.sqrt(a * a + b * b + h * h);
near(base, Math.sqrt(13), 1e-12); ck(space, 7);
const th = deg(Math.atan(h / base)); near(th, 59.0, 0.05);
const k = 40, d = 0.5 * b * k * Math.SQRT1_2;           // oblique depth offset
const A = [70, 410], B = [A[0] + a * k, A[1]], Dn = [A[0] + d, A[1] - d], Cn = [B[0] + d, B[1] - d];
const up = (p) => [p[0], p[1] - h * k];
const At = up(A), Bt = up(B), Dt = up(Dn), Ct = up(Cn); // Ct is G, the far top corner
const o = [];
const edge = (p, q, hid = false) => (hid ? dash(p[0], p[1], q[0], q[1], C.muted, 2) : line(p[0], p[1], q[0], q[1], C.ink, 3));
o.push(`<path d="M${A} L${B} L${Cn} L${Ct} L${At} Z" fill="${C.tealLight}" opacity="0.6"/>`);
[[A, B], [B, Cn], [A, At], [B, Bt], [Cn, Ct], [At, Bt], [Bt, Ct], [At, Dt], [Dt, Ct]].forEach(([p, q]) => o.push(edge(p, q)));
[[A, Dn], [Dn, Cn], [Dn, Dt]].forEach(([p, q]) => o.push(edge(p, q, true)));
o.push(dash(A[0], A[1], Cn[0], Cn[1], C.blue, 3.5));                         // base diagonal (projection)
o.push(line(A[0], A[1], Ct[0], Ct[1], C.rust, 4.5));                         // space diagonal
o.push(rightMark(Cn, A, Ct, 14));
o.push(dot(A[0], A[1], C.mustard, 7), dot(Ct[0], Ct[1], C.mustard, 7));
o.push(halo(A[0] - 10, A[1] + 30, 'A', { size: 20, weight: 700, anchor: 'end' }), halo(Ct[0] + 12, Ct[1] - 8, 'G', { size: 20, weight: 700 }));
o.push(halo(Cn[0] + 12, Cn[1] + 4, 'C', { size: 20, weight: 700 }));
o.push(halo((A[0] + B[0]) / 2, A[1] + 30, '3 cm', { size: 17, anchor: 'middle' }));
o.push(halo((B[0] + Cn[0]) / 2 + 14, (B[1] + Cn[1]) / 2 + 26, '2 cm', { size: 17 }));
o.push(t(A[0] + 90, 470, 'Oblique sketch (not to scale)', { size: 15, fill: C.muted, anchor: 'middle' }));
o.push(t(550, 470, 'Triangle ACG drawn to scale', { size: 15, fill: C.muted, anchor: 'middle' }));
o.push(halo(At[0] - 10, (A[1] + At[1]) / 2, '6 cm', { size: 17, anchor: 'end' }));
// right: triangle ACG drawn to scale
const P = [460, 410], Q = [P[0] + base * k, 410], R = [Q[0], 410 - h * k];
near(Math.hypot(R[0] - P[0], R[1] - P[1]) / k, 7, 1e-9);
o.push(`<path d="M${P} L${Q} L${R} Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`);
o.push(line(P[0], P[1], R[0], R[1], C.rust, 4.5), dash(P[0], P[1], Q[0], Q[1], C.blue, 3.5).replace('stroke-dasharray="6 6"', 'stroke-dasharray="6 6"'));
o.push(rightMark(Q, P, R, 14));
o.push(arc(P[0], P[1], 56, 0, th, C.rust, 3.5));
o.push(halo(P[0] + 92, P[1] - 36, '59.0°', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(halo(P[0] - 10, P[1] + 4, 'A', { size: 20, weight: 700, anchor: 'end' }), halo(Q[0] + 10, Q[1] + 28, 'C', { size: 20, weight: 700 }), halo(R[0] + 12, R[1] + 4, 'G', { size: 20, weight: 700 }));
o.push(halo((P[0] + Q[0]) / 2, P[1] + 30, '√13 cm', { size: 17, anchor: 'middle', fill: C.blue, weight: 700 }));
o.push(halo(Q[0] + 12, (Q[1] + R[1]) / 2, '6 cm', { size: 17 }));
o.push(halo((P[0] + R[0]) / 2 - 12, (P[1] + R[1]) / 2 - 14, '7 cm', { size: 17, anchor: 'end', weight: 700, fill: C.rust }));
o.push(steps(660, 130, 220, 'Working', [
  ['AC² = 3² + 2² = 13', { size: 16 }], ['AG² = 13 + 36 = 49', { size: 16 }], ['AG = 7 cm', { size: 16, weight: 700 }],
  ['tan θ = 6/√13', { size: 16 }], ['θ = 59.0°', { size: 16, weight: 700, fill: C.rust }],
], { size: 16 }).svg);
export const figures = [ibfig('01-cuboid-diagonal', '## Angles in 3D',
  S(500, 'Space diagonal of a 2 cm by 3 cm by 6 cm cuboid', o.join('\n')),
  'A cuboid 3 cm wide, 2 cm deep and 6 cm high. The space diagonal AG is 7 cm and the base diagonal AC is root 13 cm. The right-angled triangle ACG, drawn to scale on the right, shows the angle between the diagonal and the base is 59.0 degrees.',
  'Cuboid 2 cm by 3 cm by 6 cm (height 6 cm): base diagonal √13 cm, space diagonal 7 cm, angle with the base 59.0°.')];
