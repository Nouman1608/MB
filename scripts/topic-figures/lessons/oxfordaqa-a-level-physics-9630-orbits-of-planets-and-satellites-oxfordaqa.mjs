import { C, svg, panel, t, line, dash, dot, circ, ray, dim, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-orbits-of-planets-and-satellites-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 420, 450) + panel(470, 100, 400, 450);
  const cx = 240, cy = 330, R = 140;
  b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="8 6"/>`;
  b += circ(cx, cy, 48, C.teal, C.ink, 3) + t(cx, cy + 6, 'planet', { size: 17, weight: 700, anchor: 'middle' });
  const sx = cx, sy = cy - R;
  b += circ(sx, sy, 13, C.mustard, C.ink, 3) + t(sx - 24, sy - 12, 'satellite', { size: 16, weight: 700, anchor: 'end' });
  b += ray(sx, sy + 15, sx, sy + 70, C.rust, 4.5) + t(sx + 12, sy + 52, 'F', { size: 20, weight: 700, fill: C.rust });
  b += ray(sx + 16, sy, sx + 76, sy, C.ink, 4.5) + t(sx + 50, sy - 12, 'v', { size: 20, weight: 700 });
  b += dash(165, sy, sx - 16, sy, C.muted, 2) + dash(165, cy, cx - 50, cy, C.muted, 2);
  b += dim(165, cy, 165, sy, '', { color: C.tealDark }) + t(152, (cy + sy) / 2 + 7, 'r', { size: 20, weight: 700, fill: C.tealDark, anchor: 'end' });
  b += t(240, 150, 'Circular orbit', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(240, 498, 'GMm/r^{2} = mv^{2}/r', { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' });
  b += t(240, 526, 'Gravity does no work: speed stays constant.', { size: 16, fill: C.muted, anchor: 'middle' });
  // T^2 against r^3
  const ox = 530, oy = 440;
  b += baseAxes(ox, oy, 310, 270, '', '');
  b += rt(ox + 300, oy + 40, 'r^{3}', { size: 19, weight: 700, anchor: 'end' }) + rt(ox - 14, oy - 282, 'T^{2}', { size: 19, weight: 700 });
  b += line(ox, oy, ox + 270, oy - 220, C.rust, 4.5);
  for (const f of [0.25, 0.5, 0.75, 1]) b += dot(ox + 270 * f, oy - 220 * f, C.mustard, 7);
  b += t(670, 150, 'Orbital data on a graph', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(560, 220, 'gradient = 4π^{2}/GM', { size: 19, weight: 700, fill: C.tealDark });
  b += t(670, 498, 'Straight line through the origin.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-orbit-and-graph',
    svg(900, 590, 'Circular orbits', b),
    'A satellite on a circular orbit of radius r around a planet, with the gravitational force F pointing towards the centre and the velocity v along the tangent. Gravity provides the centripetal force, GMm over r squared equals m v squared over r. A second graph of T squared against r cubed is a straight line through the origin with gradient 4 pi squared over GM.',
    'In a circular orbit gravity provides the centripetal force; T² against r³ is a straight line through the origin with gradient 4π²/GM.',
    '## The starting point: gravity supplies the centripetal force');
}
