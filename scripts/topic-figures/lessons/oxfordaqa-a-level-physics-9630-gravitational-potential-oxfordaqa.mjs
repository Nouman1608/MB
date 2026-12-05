import { C, svg, panel, t, line, dash, dot, poly, circ, baseAxes, rt, tag, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-gravitational-potential-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 420, 475) + panel(470, 100, 400, 475);
  // V against r outside the planet: negative, curving up towards zero
  const ox = 90, oy = 230; // oy is the V = 0 line (r axis drawn at V = 0)
  b += t(240, 140, 'V against r (outside the planet)', { size: 18, weight: 700, anchor: 'middle' });
  b += `<line x1="${ox}" y1="${oy + 250}" x2="${ox}" y2="${oy - 55}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${ox}" y1="${oy}" x2="${ox + 330}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += t(ox + 326, oy - 12, 'r', { size: 20, weight: 700, anchor: 'end' }) + t(ox + 12, oy - 38, 'V', { size: 20, weight: 700 });
  const X = (r) => ox + r * 60 - 40, Y = (r) => oy + 190 / r; // r from 1 (surface) to 4.5
  const pts = []; for (let r = 1; r <= 4.7; r += 0.05) pts.push([X(r), Y(r)]);
  b += poly(pts, C.rust, 4.5);
  b += dash(X(1), oy, X(1), Y(1), C.muted, 2) + t(X(1), oy - 10, 'R', { size: 18, weight: 700, anchor: 'middle' });
  b += t(ox + 170, oy + 28, 'V = 0 at infinity', { size: 16, fill: C.muted });
  const r0 = 1.8, sl = (-190 / (r0 * r0)) * -1; // dY/dr in px per unit r = -190/r^2 (pixel y decreases as r grows)
  const x0 = X(r0), y0 = Y(r0), m = (-190 / (r0 * r0)) / 60; // dy/dx (pixel)
  b += line(x0 - 45, y0 - m * 45, x0 + 70, y0 + m * 70, C.tealDark, 3);
  b += t(x0 + 20, y0 + 60, 'gradient of tangent', { size: 15, weight: 700, fill: C.tealDark }) + t(x0 + 20, y0 + 80, '= size of g', { size: 15, weight: 700, fill: C.tealDark });
  b += t(240, 545, 'Negative everywhere, rising towards zero', { size: 16, anchor: 'middle', fill: C.muted });
  // equipotentials
  const cx = 640, cy = 337, k = 18; // px per 10^6 m
  b += t(670, 140, 'Equipotentials around the Earth', { size: 18, weight: 700, anchor: 'middle' });
  b += circ(cx, cy, 6.37 * k, C.sand, C.ink, 2);
  const eq = [[6.64, '−6.0', 62], [7.96, '−5.0', 30], [9.95, '−4.0', 0]];
  for (const [r, lab, ang] of eq) {
    b += `<circle cx="${cx}" cy="${cy}" r="${r * k}" fill="none" stroke="${C.tealDark}" stroke-width="3" stroke-dasharray="7 5"/>`;
    const a = (ang * Math.PI) / 180, ro = ang === 0 ? r * k + 8 : 9.95 * k + 16;
    const px = cx + r * k * Math.cos(a), py = cy - r * k * Math.sin(a), qx = cx + ro * Math.cos(a), qy = cy - ro * Math.sin(a);
    b += line(px, py, qx, qy, C.tealDark, 1.5) + dot(px, py, C.tealDark, 3.5);
    b += t(qx + 4, qy + (ang === 0 ? 5 : -4), lab, { size: 15, weight: 700, fill: C.tealDark });
  }
  b += t(cx, cy + 6, 'Earth', { size: 18, weight: 700, anchor: 'middle' });
  b += rt(655, 548, 'values in 10^{7} J kg^{−1}; equal steps of ΔV', { size: 15, anchor: 'middle' });
  b += t(655, 570, 'are further apart further out', { size: 15, anchor: 'middle' });
  add('01-potential-graph-equipotentials',
    svg(900, 600, 'Gravitational potential and equipotentials', b),
    'Left: a graph of gravitational potential V against distance r outside a planet of radius R. V is negative everywhere and curves up towards zero, which is its value at infinity; the gradient of a tangent gives the size of g. Right: concentric equipotential surfaces around the Earth at potentials of −6.0, −5.0 and −4.0 times 10 to the 7 joules per kilogram, spaced further apart the further out they are, because the field is weaker there.',
    'Gravitational potential is negative and rises towards zero with distance; equipotentials are concentric spheres, with equal steps of ΔV further apart further out.',
    '## Equipotential surfaces');
}
