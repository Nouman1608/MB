// Cambridge IGCSE Mathematics 0580 5.3 circles, arcs and sectors: the notes' worked reminder (radius 6 cm, angle 120 degrees).
import { C, S, fig, t, wedge, arc, pol, along, steps, ck, near, halo, label, line } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-circles-arcs-and-sectors';
export const needles = ['120°', '12π', '4π'];
const r = 6, th = 120;
const arcL = (th / 360) * 2 * r; // in multiples of pi
const areaS = (th / 360) * r * r;
ck(arcL, 4); ck(areaS, 12); ck(th / 360, 1 / 3);
const k = 34, cx = 130, cy = 360; // origin at the apex; the sector is centred about the vertical axis
const a0 = 90 - th / 2, a1 = 90 + th / 2;
const P = pol(cx + 100, cy, r * k, a0), Q = pol(cx + 100, cy, r * k, a1), O = [cx + 100, cy];
const o = [];
o.push(wedge(O[0], O[1], r * k, a0, a1, C.cream, C.olive, 4));
// arc highlighted
o.push(arc(O[0], O[1], r * k, a0, a1, C.rust, 7));
o.push(arc(O[0], O[1], 36, a0, a1, C.ink, 3));
const lm = pol(O[0], O[1], 66, 90);
o.push(label(lm[0], lm[1] + 4, '120°', { size: 20 }));
o.push(`<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="${C.ink}"/>`);
o.push(along(O, P, 'r = 6 cm', 22, [O[0], O[1] - 100], { fill: C.olive }));
o.push(along(O, Q, 'r = 6 cm', 22, [O[0], O[1] - 100], { fill: C.olive }));
const t1 = pol(O[0], O[1], r * k + 30, 90);
o.push(label(t1[0], t1[1] - 6, 'arc', { size: 20, fill: C.rust }));
o.push(steps(430, 130, 440, 'Radius 6 cm, angle 120°', [
  ['120/360 = ⅓', { fill: C.muted }],
  ['Arc = ⅓ × 12π = 4π cm', { weight: 700, fill: C.rust }],
  ['Area = ⅓ × 36π = 12π cm²', { weight: 700, fill: C.olive }],
  ['Perimeter = (4π + 12) cm', { weight: 700 }],
  ['perimeter = arc length + 2r', { size: 16, fill: C.muted }],
], { size: 21 }).svg);
export const figures = [fig('01-sector-arc-area-perimeter', '## Arcs and sectors',
  S(470, 'Arc length, sector area and perimeter', o.join('\n')),
  'A sector of a circle with radius 6 centimetres and angle 120 degrees. The arc length is one third of 12 pi, which is 4 pi centimetres; the area is one third of 36 pi, which is 12 pi square centimetres; the perimeter is 4 pi plus 12 centimetres.',
  'Sector with radius 6 cm and angle 120°: arc = ⅓ × 12π = 4π cm, area = ⅓ × 36π = 12π cm², perimeter = (4π + 12) cm.')];
