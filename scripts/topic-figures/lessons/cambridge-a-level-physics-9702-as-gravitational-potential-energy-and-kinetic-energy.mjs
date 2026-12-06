import { C, svg, panel, t, rt, ray, dash, dot, line, make, rect, circ, poly, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-gravitational-potential-energy-and-kinetic-energy');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'Pendulum bob released from rest', { size: 19, weight: 700, anchor: 'middle' });
  const px = 450, py = 175, L = 270, th = 0.9;
  const hx = px - L * Math.sin(th), hy = py + L * Math.cos(th), bx = px, by = py + L;
  b += line(px - 60, py, px + 60, py, C.ink, 5);
  b += line(px, py, hx, hy, C.ink, 3) + circ(hx, hy, 18, C.rust, C.ink, 2.5);
  b += dash(px, py, px, by + 30, C.muted, 2) + line(px, py, bx, by, C.muted, 1.5);
  b += circ(bx, by, 18, '#ffffff', C.ink, 2.5);
  b += dash(hx + 20, hy, 640, hy, C.muted, 2) + dash(bx + 24, by, 640, by, C.muted, 2);
  b += ray(620, hy, 620, by, C.ink, 2.5) + ray(620, by, 620, hy, C.ink, 2.5);
  b += t(634, (hy + by) / 2 + 6, 'Δh = 0.45 m', { size: 17, weight: 700 });
  b += t(bx, by + 56, 'lowest point', { size: 16, weight: 700, anchor: 'middle' });
  b += t(hx - 28, hy + 6, 'released from rest', { size: 16, weight: 700, anchor: 'end' });
  b += t(70, 410, 'v = √(2gΔh)', { size: 18, weight: 700 }) + t(70, 436, '= √(2 × 9.81 × 0.45)', { size: 17 }) + t(70, 462, '= 2.97 m s⁻¹', { size: 18, weight: 700 });
  b += t(70, 495, 'string tension is perpendicular to the', { size: 15, fill: C.muted }) + t(70, 515, 'motion, so it does no work', { size: 15, fill: C.muted });
  add('01-pendulum-height-and-speed',
    svg(900, 560, 'Pendulum energy transfer', b),
    'A pendulum bob pulled to one side and released from rest at a height of 0.45 metres above its lowest point, with a dashed vertical line through the pivot and a height difference marked. Beside it the speed at the bottom is worked out as 2.97 metres per second.',
    'A bob released from rest 0.45 m above its lowest point reaches v = √(2gΔh) = 2.97 m s⁻¹ at the bottom; the string tension is perpendicular to the motion and does no work.',
    '## Why the mass often cancels');
}
