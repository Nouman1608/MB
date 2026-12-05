// Cambridge O Level Mathematics 4024 5.3 Circles, arcs and sectors: r = 10, theta = 72 degrees (notes example).
import { assert, C, svg, panel, t, line, circle, wedge, pol, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-circles-arcs-and-sectors';
export const notesAfter = '### Examples';
export const needles = ['r = 10', '72°'];

const r = 10, th = 72;
const frac = th / 360; assert.ok(near(frac, 1 / 5));
assert.ok(near(frac * 2 * r, 4)); // arc = 4 pi
assert.ok(near(frac * r * r, 20)); // area = 20 pi
const R = 185, O = [290, 370];
const o = [];
o.push(circle(O[0], O[1], R, '#ffffff', C.ink, 4));
o.push(wedge(O[0], O[1], R, 90 - th / 2, 90 + th / 2, C.cream, C.olive));
const p0 = pol(O[0], O[1], R, 90 - th / 2), p1 = pol(O[0], O[1], R, 90 + th / 2);
o.push(line(O[0], O[1], p0[0], p0[1], C.ink, 4));
o.push(line(O[0], O[1], p1[0], p1[1], C.ink, 4));
// highlight the arc
const large = 0;
o.push(`<path d="M${p0[0].toFixed(2)},${p0[1].toFixed(2)} A${R},${R} 0 ${large} 0 ${p1[0].toFixed(2)},${p1[1].toFixed(2)}" fill="none" stroke="${C.rust}" stroke-width="8" stroke-linecap="round"/>`);
o.push(`<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="${C.ink}"/>`);
const pa = pol(O[0], O[1], 70, 90);
o.push(t(pa[0], pa[1] + 2, '72°', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
const pr = pol(O[0], O[1], R / 2, 90 + th / 2 + 4);
o.push(t(pr[0] - 14, pr[1] + 20, '10', { size: 22, weight: 700, anchor: 'end' }));
o.push(t(O[0], O[1] - R - 22, 'arc', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(O[0], O[1] + 130, 'sector', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(panel(540, 190, 320, 360));
const rows = [['r = 10, θ = 72°', 700, 22, C.ink], ['Fraction = 72/360 = 1/5', 400, 20, C.ink], ['Circumference = 2πr = 20π', 400, 20, C.ink], ['Arc = 1/5 × 20π = 4π', 700, 21, C.rust], ['Area of circle = πr² = 100π', 400, 20, C.ink], ['Sector = 1/5 × 100π = 20π', 700, 21, C.olive]];
rows.forEach(([txt, w, sz, f], i) => o.push(t(560, 240 + i * 55, txt, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-arc-and-sector', '## Arcs and sectors',
  svg(W, 620, 'Arc length and sector area', o.join('\n'), 'A 72° sector is 1/5 of a circle of radius 10'),
  'A circle of radius 10 with a sector of angle 72 degrees shaded. The arc is highlighted. Since 72 over 360 is one fifth, the arc length is one fifth of 20 pi, which is 4 pi, and the sector area is one fifth of 100 pi, which is 20 pi.',
  'A sector of angle 72° in a circle of radius 10 is 1/5 of the circle: arc = 1/5 × 20π = 4π and sector area = 1/5 × 100π = 20π.')];
