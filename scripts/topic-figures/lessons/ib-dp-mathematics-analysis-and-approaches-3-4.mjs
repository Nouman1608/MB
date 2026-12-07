// IB AA 3.4: the notes' self-test question 11, minor segment with r = 4 cm and theta = pi/2.
import { C, S, ibfig, t, line, halo, steps, ck, near, arc, rightMark, pol, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-4';
const r = 4, th = Math.PI / 2;
const sector = 0.5 * r * r * th, tri = 0.5 * r * r * Math.sin(th), seg = sector - tri;
near(sector, 4 * Math.PI, 1e-12); ck(tri, 8); near(seg, 0.5 * 16 * (Math.PI / 2 - 1), 1e-12); near(seg, 4 * Math.PI - 8, 1e-12);
const k = 46, O = [140, 400], A = [O[0] + r * k, O[1]], B = [O[0], O[1] - r * k];
const o = [];
o.push(`<path d="M${A} A${r * k},${r * k} 0 0 0 ${B} Z" fill="${C.teal}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`);
o.push(`<path d="M${O} L${A} L${B} Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`);
o.push(rightMark(O, A, B, 22));
o.push(halo(O[0] - 14, O[1] + 26, 'O', { size: 20, weight: 700, anchor: 'end' }), halo(A[0] + 12, A[1] + 28, 'A', { size: 20, weight: 700 }), halo(B[0] - 14, B[1] - 6, 'B', { size: 20, weight: 700, anchor: 'end' }));
o.push(halo((O[0] + A[0]) / 2, O[1] + 28, 'r = 4 cm', { size: 17, anchor: 'middle' }));
o.push(halo(O[0] - 12, (O[1] + B[1]) / 2, 'r = 4 cm', { size: 17, anchor: 'end' }));
o.push(halo(O[0] + 52, O[1] - 30, 'θ = π/2', { size: 17, weight: 700, fill: C.rust }));
o.push(key(60, 462, [[C.teal, 'minor segment (shaded)'], [C.cream, 'triangle OAB']], { size: 16 }));
o.push(steps(430, 130, 450, 'Segment = sector − triangle', [
  ['Sector: ½r²θ = ½ × 16 × π/2 = 4π', { size: 18 }],
  ['Triangle: ½r² sin θ = ½ × 16 × 1 = 8', { size: 18 }],
  ['Segment = 4π − 8 cm²', { size: 18, weight: 700, fill: C.tealDark }],
], { size: 18 }).svg);
export const figures = [ibfig('01-minor-segment', '## Chords and segments',
  S(500, 'Minor segment: r = 4 cm, θ = π/2', o.join('\n')),
  'A quarter circle of radius 4 centimetres with centre O and points A and B on the circle. The triangle OAB is cream and the minor segment between chord AB and the arc is shaded teal. The segment area is the sector 4 pi minus the triangle 8, which is 4 pi minus 8 square centimetres.',
  'Minor segment for r = 4 cm and θ = π/2: sector 4π minus triangle 8 gives 4π − 8 cm².')];
