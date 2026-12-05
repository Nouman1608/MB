// Cambridge IGCSE Mathematics 0580 5.4 area and perimeter: the notes' trapezium (area 66, h 6, one side 7).
import { C, S, fig, t, poly, dash, rightMark, steps, ck, halo } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-area-and-perimeter';
export const needles = ['66 cm²', '15 cm'];
const A = 66, h = 6, a = 7;
const bb = (2 * A) / h - a; ck(bb, 15); ck(0.5 * (a + bb) * h, 66);
const k = 22; // px per cm
const x0 = 50, yb = 300;
const P1 = [x0, yb], P2 = [x0 + bb * k, yb], P3 = [x0 + 80 + a * k, yb - h * k], P4 = [x0 + 80, yb - h * k];
ck((P3[0] - P4[0]) / k, 7); ck((P2[0] - P1[0]) / k, 15); ck((P1[1] - P4[1]) / k, 6);
const o = [];
o.push(poly([P1, P2, P3, P4], C.tealLight, C.ink, 4));
o.push(dash(P4[0], P4[1], P4[0], yb, C.rust, 2.5));
o.push(rightMark([P4[0], yb], [P4[0] + 10, yb], [P4[0], yb - 10], 14));
o.push(t((P3[0] + P4[0]) / 2, P4[1] - 16, 'a = 7 cm', { size: 20, weight: 700, anchor: 'middle' }));
o.push(t((P1[0] + P2[0]) / 2, yb + 34, 'b = 15 cm', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(P4[0] + 14, (P4[1] + yb) / 2 + 6, 'h = 6 cm', { size: 20, weight: 700 }));
o.push(steps(430, 120, 440, 'Missing parallel side', [
  'Area 66 cm², height 6 cm,', 'one parallel side 7 cm',
  ['b = 2A ÷ h − a', { weight: 700 }],
  'b = 2 × 66 ÷ 6 − 7',
  ['b = 22 − 7 = 15 cm', { weight: 700, fill: C.rust }],
  ['Check: ½ × (7 + 15) × 6 = 66', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-trapezium-missing-side', '## Using area to form an equation',
  S(400, 'Finding a missing parallel side', o.join('\n')),
  'A trapezium with parallel sides 7 centimetres and 15 centimetres and perpendicular height 6 centimetres, with the working b equals 2 times 66 divided by 6 minus 7, giving 15 centimetres.',
  'Trapezium of area 66 cm², height 6 cm and one parallel side 7 cm: b = 2 × 66 ÷ 6 − 7 = 15 cm.')];
