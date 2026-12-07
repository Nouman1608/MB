import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, circ, headOn } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-gravitational-force-between-point-masses');
export { slug, figures };
const arc = (cx, cy, r, a0, a1, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
{
  let b = panel(30, 100, 420, 470) + panel(470, 100, 400, 470);
  // left: circular orbit
  const cx = 240, cy = 340, Re = 60, ro = 150;
  b += t(240, 138, 'Circular orbit', { size: 19, weight: 700, anchor: 'middle' });
  b += `<circle cx="${cx}" cy="${cy}" r="${ro}" fill="none" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="8 7"/>`;
  b += circ(cx, cy, Re, '#dce9e7', C.tealDark, 3.5) + t(cx, cy + 7, 'Earth', { size: 18, weight: 700, anchor: 'middle' });
  const a = -Math.PI / 4, sx = cx + ro * Math.cos(a), sy = cy + ro * Math.sin(a);
  b += dot(sx, sy, C.mustard, 11);
  b += ray(sx, sy, sx - 70 * Math.cos(a), sy - 70 * Math.sin(a), C.rust, 4);
  b += ray(sx, sy, sx - 70 * Math.sin(a), sy + 70 * Math.cos(a), C.blue, 4);
  b += t(sx - 66, sy + 30, 'F = GMm/r²', { size: 17, weight: 700, fill: C.rust, anchor: 'end' });
  b += t(sx + 56, sy + 66, 'v', { size: 20, weight: 700, fill: C.blue });
  // radius line from centre to satellite (r)
      b += t(240, 520, 'GMm/r² = mv²/r, so v = √(GM/r)', { size: 16, weight: 700, anchor: 'middle' });
  b += t(240, 548, 'r = distance from the centre of the Earth', { size: 15, fill: C.muted, anchor: 'middle' });
  // right: geostationary
  const gx = 670, gy = 340, gr = 22, go = 140;
  b += t(670, 138, 'Geostationary orbit', { size: 19, weight: 700, anchor: 'middle' });
  b += `<circle cx="${gx}" cy="${gy}" r="${go}" fill="none" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="8 7"/>`;
  b += circ(gx, gy, gr + 6, '#dce9e7', C.tealDark, 3.5);
  const a1 = arc(gx, gy, go, -1.15, -2.3);
  b += poly(a1, C.blue, 4) + headOn(a1, a1.length - 1, C.blue, 18);
  b += t(gx, gy + 7, 'Earth', { size: 13, weight: 700, anchor: 'middle' });
  const a2 = arc(gx, gy, 46, -0.6, -2.6);
  b += poly(a2, C.ink, 3) + headOn(a2, a2.length - 1, C.ink, 14);
  b += dot(gx + go * Math.cos(-0.9), gy + go * Math.sin(-0.9), C.mustard, 11);
  b += t(gx, gy - 160, 'moves west to east', { size: 16, weight: 700, fill: C.blue, anchor: 'middle' });
  b += t(gx, gy + 100, 'same direction', { size: 15, anchor: 'middle' }) + t(gx, gy + 118, 'as Earth rotates', { size: 15, anchor: 'middle' });
  b += t(670, 506, 'period 24 hours, above the Equator', { size: 16, weight: 700, anchor: 'middle' }) + t(670, 528, 'radius ≈ 4.22 × 10⁷ m', { size: 16, weight: 700, anchor: 'middle' });
  b += t(670, 550, 'seen from above the North Pole; not to scale', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-circular-and-geostationary-orbits',
    svg(900, 600, 'Orbits under gravity', b),
    'Left: a satellite on a dashed circular orbit around the Earth, with a red arrow of gravitational force F pointing to the centre of the Earth, a blue arrow of velocity v along the tangent. Right: a geostationary satellite on a dashed circular orbit around the Earth, moving west to east in the same direction as the Earth rotates, with a period of 24 hours and directly above the Equator.',
    'Gravity is the only force on a satellite and provides the centripetal force, so GMm/r² = mv²/r. A geostationary satellite orbits west to east above the Equator with a period of 24 hours.',
    '## Analysing circular orbits');
}
