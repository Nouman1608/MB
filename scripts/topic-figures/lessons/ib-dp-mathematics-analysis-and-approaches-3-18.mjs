// IB AA 3.18: why the line-plane angle uses sine: the angle between b and the normal n is 90 degrees minus phi.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, arrow, arc, rightMark, rad, deg, pol } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-18';
const phi = 35; // drawn angle between the line and the plane (illustrative)
const P = [330, 400];
const bAng = phi; // direction of b measured from the plane (maths degrees)
const nAng = 90;
ck(nAng - bAng, 90 - phi); // angle between b and n
near(Math.cos(rad(90 - phi)), Math.sin(rad(phi)), 1e-12); // cos(90 - phi) = sin(phi): the formula uses sine
const o = [];
// plane seen edge-on: a closed thin band
o.push(`<path d="M90,${P[1] - 7} L520,${P[1] - 7} L520,${P[1] + 7} L90,${P[1] + 7} Z" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`);
o.push(t(100, P[1] + 34, 'plane (seen edge-on)', { size: 17, weight: 700, fill: C.tealDark }));
// the line through P at angle phi to the plane
const a0 = pol(P[0], P[1], -100, bAng), a1 = pol(P[0], P[1], 215, bAng);
o.push(line(a0[0], a0[1], a1[0], a1[1], C.rust, 3.5));
const bEnd = pol(P[0], P[1], 200, bAng);
o.push(arrow(P[0], P[1], ...pol(P[0], P[1], 188, bAng), { color: C.blue, w: 5, marker: 'ah' }));
const nEnd = [P[0], P[1] - 200];
o.push(arrow(P[0], P[1], nEnd[0], nEnd[1] + 12, { color: C.olive, w: 5, marker: 'ahO' }));
o.push(rightMark(P, nEnd, [P[0] - 40, P[1]], 16, C.ink));
o.push(arc(P[0], P[1], 90, 0, bAng, C.tealDark, 3.5));
o.push(arc(P[0], P[1], 130, bAng, nAng, C.blue, 3.5));
o.push(dot(P[0], P[1], '#ffffff', 6));
o.push(halo(P[0] + 100, P[1] - 28, 'φ', { size: 22, weight: 700, fill: C.tealDark }));
const lm = pol(P[0], P[1], 160, (bAng + nAng) / 2);
o.push(halo(lm[0] + 6, lm[1] - 4, '90° − φ', { size: 18, weight: 700, fill: C.blue }));
o.push(halo(bEnd[0] + 4, bEnd[1] + 34, 'b', { size: 22, weight: 700, fill: C.blue }));
o.push(halo(nEnd[0] - 14, nEnd[1] + 10, 'n', { size: 22, weight: 700, fill: C.olive, anchor: 'end' }));
o.push(halo(a0[0] - 10, a0[1] + 6, 'line', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(steps(550, 140, 330, 'Line and plane', [
  ['φ: angle between line and plane', { size: 15 }],
  ['b = direction of the line', { size: 15 }],
  ['n = normal to the plane', { size: 15 }],
  ['Angle between b and n: 90° − φ', { size: 15, weight: 700, fill: C.blue }],
  ['sin φ = |b · n| / (|b| |n|)', { size: 17, weight: 700, fill: C.tealDark }],
], { size: 17 }).svg);
export const figures = [ibfig('01-line-plane-angle', '## A line and a plane',
  S(480, 'Why the line–plane angle uses sine', o.join('\n')),
  'Side view of a plane seen edge-on with its normal n pointing straight up and a line crossing it. The line makes an angle φ with the plane, so its direction b makes an angle of 90° − φ with the normal n. This is why the line–plane angle uses sin φ = |b · n| / (|b| |n|).',
  'The angle between b and n is 90° − φ, so the line–plane formula uses sine: sin φ = |b · n| / (|b| |n|).')];
