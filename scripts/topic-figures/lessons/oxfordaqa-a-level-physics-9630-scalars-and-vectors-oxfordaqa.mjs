import { C, svg, panel, t, line, poly, ray, ang, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-scalars-and-vectors-oxfordaqa');
export { slug, figures };

{
  const sx = 120, sy = 430, ex = 440, ey = 230;
  let b = panel(30, 100, 840, 460);
  b += ray(sx, sy, ex - 6, sy, C.rust, 5) + ray(ex, sy - 4, ex, ey + 22, C.tealDark, 5) + ray(sx, sy, ex - 14, ey + 10, C.ink, 5);
  b += poly([[ex - 22, sy], [ex - 22, sy - 22], [ex, sy - 22]], C.muted, 2);
  b += ang(sx, sy, 70, 0, -Math.atan2(sy - ey, ex - sx), 'θ', sx + 90, sy - 20, C.muted);
  b += t((sx + ex) / 2, sy + 34, 'a', { size: 22, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(ex + 22, (sy + ey) / 2 + 8, 'b', { size: 22, weight: 700, fill: C.tealDark });
  b += t((sx + ex) / 2 - 30, (sy + ey) / 2 - 20, 'R', { size: 22, weight: 700, anchor: 'middle' });
  b += t(560, 250, 'Two perpendicular vectors', { size: 19, weight: 700 });
  b += rt(560, 310, 'R = √(a^{2} + b^{2})', { size: 22, weight: 700, fill: C.tealDark });
  b += t(560, 360, 'tan θ = b / a', { size: 22, weight: 700, fill: C.tealDark });
  b += t(560, 410, 'Say what θ is measured from.', { size: 17, fill: C.muted });
  b += t(560, 438, 'Here: from the direction of a.', { size: 17, fill: C.muted });
  b += t(450, 520, 'Vectors added tip to tail: R is the resultant of a and b.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-perpendicular-vectors',
    svg(900, 590, 'Adding perpendicular vectors', b),
    'Two perpendicular vectors a and b drawn tip to tail with their resultant R as the hypotenuse of a right-angled triangle. The magnitude of the resultant is the square root of a squared plus b squared and the direction is given by tan theta equals b over a, with the angle theta measured from the direction of a.',
    'Two perpendicular vectors added tip to tail: R = √(a² + b²) and tan θ = b/a, with θ measured from a stated direction.',
    '### Perpendicular vectors');
}
