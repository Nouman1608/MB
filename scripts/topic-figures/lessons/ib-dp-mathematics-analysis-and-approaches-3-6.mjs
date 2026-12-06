// IB AA 3.6: the notes' quick example sin(theta) = 5/13 with theta obtuse, and the double angle point.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, arc, pol, deg } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-6';
const s = 5 / 13, cs = -Math.sqrt(1 - s * s);
near(cs, -12 / 13, 1e-12); near(s / cs, -5 / 12, 1e-12);
const s2 = 2 * s * cs, c2 = 1 - 2 * s * s;
near(s2, -120 / 169, 1e-12); near(c2, 119 / 169, 1e-12); near(c2, cs * cs - s * s, 1e-12);
const th = deg(Math.atan2(s, cs)), th2 = 2 * th;
near(th, 157.38, 0.01); near(th2, 314.76, 0.01);
const R = 150, c = [290, 330];
const o = [];
o.push(`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
o.push(line(c[0] - R - 25, c[1], c[0] + R + 25, c[1], C.ink, 2.5), line(c[0], c[1] - R - 25, c[0], c[1] + R + 25, C.ink, 2.5));
const P = pol(c[0], c[1], R, th), Q = pol(c[0], c[1], R, th2);
near((P[0] - c[0]) / R, cs, 1e-12); near((c[1] - P[1]) / R, s, 1e-12); near((Q[0] - c[0]) / R, c2, 1e-12); near((c[1] - Q[1]) / R, s2, 1e-12);
o.push(line(c[0], c[1], P[0], P[1], C.rust, 3.5), line(c[0], c[1], Q[0], Q[1], C.blue, 3.5));
o.push(arc(c[0], c[1], 45, 0, th, C.rust, 3), arc(c[0], c[1], 75, 0, th2, C.blue, 3));
o.push(dot(P[0], P[1], C.mustard, 7), dot(Q[0], Q[1], C.mustard, 7));
o.push(halo(P[0] - 14, P[1] - 12, 'P', { size: 22, weight: 700, anchor: 'end' }), halo(Q[0] + 14, Q[1] + 20, 'Q', { size: 22, weight: 700 }));
o.push(halo(c[0] + 52, c[1] - 22, 'θ', { size: 20, weight: 700, fill: C.rust }));
{ const L = pol(c[0], c[1], 98, 232); o.push(halo(L[0], L[1] + 7, '2θ', { size: 20, weight: 700, fill: C.blue, anchor: 'middle' })); }
o.push(steps(540, 125, 340, 'sin θ = 5/13, θ obtuse', [
  ['P = (cos θ, sin θ)', { size: 16, weight: 700 }],
  ['cos θ = −12/13', { size: 16 }], ['tan θ = −5/12', { size: 16 }],
  ['Q = (cos 2θ, sin 2θ)', { size: 16, weight: 700 }],
  ['sin 2θ = 2(5/13)(−12/13) = −120/169', { size: 16, fill: C.blue }],
  ['cos 2θ = 1 − 2(5/13)² = 119/169', { size: 16, fill: C.blue }],
], { size: 17 }).svg);
o.push(t(c[0], 520, 'Unit circle on equal axes: P at angle θ, Q at angle 2θ.', { size: 15, fill: C.muted, anchor: 'middle' }));
export const figures = [ibfig('01-double-angle-circle', '## The double angle identities',
  S(550, 'Double angle on the unit circle', o.join('\n')),
  'The unit circle with point P at an obtuse angle theta where sine is 5 over 13, and point Q at angle 2 theta. P is at minus 12 over 13, 5 over 13 and Q is at 119 over 169, minus 120 over 169.',
  'sin θ = 5/13 with θ obtuse: cos θ = −12/13, tan θ = −5/12, sin 2θ = −120/169, cos 2θ = 119/169.')];
