import { C, svg, panel, t, rt, poly, ray, dot, line, make, circ, dim, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-force-on-a-moving-charge');
export { slug, figures };
{
  const cross = (x, y) => line(x - 7, y - 7, x + 7, y + 7, C.muted, 2.5) + line(x - 7, y + 7, x + 7, y - 7, C.muted, 2.5);
  let b = panel(30, 110, 420, 440) + panel(470, 110, 400, 440);
  const R = 105;
  // field of crosses
  const field = (x0, y0, w, h) => { let s = ''; for (let x = x0; x <= x0 + w; x += 45) for (let y = y0; y <= y0 + h; y += 45) s += cross(x, y); return s; };
  b += field(70, 190, 340, 315) + field(500, 190, 340, 315);
  // positive: moving right at bottom of a circle, force up, centre above
  {
    const cx = 240, cy = 340;
    b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-dasharray="3 0"/>`;
    // arrowhead on the circle at the bottom pointing right (counterclockwise on screen)
    b += ray(cx - 30, cy + R, cx + 6, cy + R, C.rust, 3.5);
    b += dot(cx, cy + R, C.rust, 12) + t(cx, cy + R + 6, '+', { size: 18, weight: 700, fill: '#fff', anchor: 'middle' });
    b += ray(cx + 20, cy + R, cx + 90, cy + R, C.ink, 4) + tag(cx + 100, cy + R + 8, 'v', { size: 19 });
    b += ray(cx, cy + R - 16, cx, cy + R - 80, C.blue, 4) + tag(cx + 20, cy + R - 50, 'F', { size: 19, fill: C.blue });
    b += dot(cx, cy, C.ink, 3) + line(cx, cy, cx - R * 0.707, cy - R * 0.707, C.ink, 2) + tag(cx - R * 0.4 - 6, cy - R * 0.3 - 6, 'r', { size: 18 });
    b += t(240, 150, 'Positive charge: anticlockwise', { size: 18, weight: 700, anchor: 'middle' });
  }
  // negative: moving right at the top of a circle, force down, centre below
  {
    const cx = 670, cy = 340;
    b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.rust}" stroke-width="3.5"/>`;
    b += ray(cx - 30, cy - R, cx + 6, cy - R, C.rust, 3.5);
    b += dot(cx, cy - R, C.blue, 12) + t(cx, cy - R + 5, '−', { size: 20, weight: 700, fill: '#fff', anchor: 'middle' });
    b += ray(cx + 20, cy - R, cx + 90, cy - R, C.ink, 4) + tag(cx + 100, cy - R + 8, 'v', { size: 19 });
    b += ray(cx, cy - R + 16, cx, cy - R + 80, C.blue, 4) + tag(cx + 20, cy - R + 62, 'F', { size: 19, fill: C.blue });
    b += dot(cx, cy, C.ink, 3) + line(cx, cy, cx + R * 0.707, cy + R * 0.707, C.ink, 2) + tag(cx + R * 0.4 + 14, cy + R * 0.3 + 14, 'r', { size: 18 });
    b += t(670, 150, 'Negative charge: clockwise', { size: 18, weight: 700, anchor: 'middle' });
  }
  b += t(450, 585, 'Field B into the page (×). The force is always perpendicular to v, so the speed is constant: r = mv/(BQ).', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-charged-particles-in-a-field',
    svg(900, 615, 'Charged particles in a uniform magnetic field', b),
    'Two diagrams with a uniform magnetic field into the page shown by crosses. Left: a positive charge moving to the right at the bottom of a circle has the force F upwards, perpendicular to its velocity, towards the centre, so it moves in an anticlockwise circle of radius r. Right: a negative charge moving to the right at the top of a circle has the force downwards towards the centre, so it moves in a clockwise circle.',
    'In a magnetic field into the page, a positive charge moving right is pushed up and a negative charge moving right is pushed down; the force is always perpendicular to v, giving circular paths.',
    '## Circular motion in a uniform field');
}
