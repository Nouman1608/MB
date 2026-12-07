// IB AA 3.2: the notes' self-test triangle with sides 4 cm and 6 cm and included angle 120 degrees (cosine rule, area).
import { C, S, ibfig, t, line, halo, steps, ck, near, arc, pol, dist, mid, deg } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-2';
const s1 = 4, s2 = 6, ang = 120;
const c2 = s1 * s1 + s2 * s2 - 2 * s1 * s2 * Math.cos((ang * Math.PI) / 180);
near(c2, 76, 1e-9); near(Math.sqrt(c2), 2 * Math.sqrt(19), 1e-12);
const area = 0.5 * s1 * s2 * Math.sin((ang * Math.PI) / 180); near(area, 6 * Math.sqrt(3), 1e-12);
const k = 42, Cc = [150, 380];
const A = [Cc[0] + s2 * k, Cc[1]], B = pol(Cc[0], Cc[1], s1 * k, ang);
near(dist(A, B) / k, Math.sqrt(76), 1e-9);
const o = [];
o.push(`<path d="M${Cc} L${A} L${B} Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`);
o.push(line(A[0], A[1], B[0], B[1], C.rust, 5));
o.push(arc(Cc[0], Cc[1], 34, 0, ang, C.rust, 3.5));
o.push(halo(Cc[0] + 4, Cc[1] - 46 + 0, '120°', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
o.push(halo((Cc[0] + A[0]) / 2, Cc[1] + 30, '6 cm', { size: 18, weight: 700, anchor: 'middle' }));
const m = mid(Cc, B);
o.push(halo(m[0] - 14, m[1] - 4, '4 cm', { size: 18, weight: 700, anchor: 'end' }));
const m2 = mid(A, B);
o.push(halo(m2[0] + 16, m2[1] - 8, 'c', { size: 20, weight: 700, fill: C.rust, anchor: 'start' }));
o.push(steps(540, 130, 340, 'Cosine rule, then area', [
  ['c² = 4² + 6² − 2(4)(6) cos 120°', { size: 17 }],
  ['c² = 16 + 36 + 24 = 76', { size: 17 }],
  ['c = 2√19 cm', { size: 17, weight: 700, fill: C.rust }],
  ['Area = ½ × 4 × 6 × sin 120°', { size: 17 }],
  ['Area = 6√3 cm²', { size: 17, weight: 700, fill: C.tealDark }],
], { size: 17 }).svg);
o.push(t(300, 450, 'Drawn to scale', { size: 15, fill: C.muted, anchor: 'middle' }));
export const figures = [ibfig('01-cosine-rule-120', '## Working exactly (Paper 1)',
  S(480, 'Two sides and the included angle', o.join('\n')),
  'A triangle drawn to scale with sides 4 cm and 6 cm meeting at an included angle of 120 degrees. The cosine rule gives the third side c squared equals 76, so c is 2 root 19 cm, and the area is 6 root 3 square centimetres.',
  'Sides 4 cm and 6 cm with included angle 120°: c² = 76, so c = 2√19 cm, and the area is 6√3 cm².')];
