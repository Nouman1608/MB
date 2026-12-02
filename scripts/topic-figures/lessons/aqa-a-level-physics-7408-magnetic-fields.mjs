import { C, svg, panel, t, tl, line, dot, circ, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-magnetic-fields');
export { slug, figures };

// 01 charged particle circling in a uniform field
{
  const cx = 360, cy = 320, r = 125;
  let s = panel(30, 110, 840, 400);
  // field into page: crosses (kept clear of the labels)
  const keep = (x, y) => !(x > cx - 70 && x < cx + 170 && y > cy + r - 30 && y < cy + r + 55) && !(x > 480 && x < 640 && y > 400 && y < 470) && !(Math.hypot(x - cx, y - cy) < 28);
  for (let x = 90; x <= 640; x += 70) for (let y = 150; y <= 490; y += 60) {
    if (!keep(x, y)) continue;
    s += line(x - 7, y - 7, x + 7, y + 7, C.panelEdge, 3) + line(x - 7, y + 7, x + 7, y - 7, C.panelEdge, 3);
  }
  // circular path, counter-clockwise on screen, with arrowheads
  const arc = (a1, a2) => {
    const p = (a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${p(a1)} A${r},${r} 0 0 0 ${p(a2)}" fill="none" stroke="${C.tealDark}" stroke-width="4" marker-end="url(#ahT)"/>`;
  };
  s += arc(Math.PI / 2, 0.02) + arc(0, -Math.PI / 2 + 0.02) + arc(-Math.PI / 2, -Math.PI + 0.02) + arc(Math.PI, Math.PI / 2 + 0.3);
  // particle at the bottom, moving right; force towards the centre
  const px = cx, py = cy + r;
  s += ray(px, py, px + 95, py, C.ink, 4) + t(px + 105, py + 6, 'v', { size: 20, weight: 700 });
  s += ray(px, py, px, py - 70, C.rust, 4) + t(px + 14, py - 40, 'F', { size: 20, weight: 700, fill: C.rust });
  s += dot(px, py, C.mustard, 11) + t(px, py + 6, '+', { size: 18, weight: 700, anchor: 'middle' });
  s += dot(cx, cy, C.ink, 4) + line(cx, cy, cx + r * 0.7, cy - r * 0.7, C.ink, 2.5) + t(cx + 60, cy - 26, 'r', { size: 20, weight: 700 });
  // key
  s += tl(660, 190, ['B into the page', '(crosses)'], { size: 18, weight: 700 }, 24);
  s += tl(660, 260, ['Force is perpendicular', 'to v, so it does no', 'work: constant speed,', 'circular path.'], { size: 16, fill: C.ink }, 22);
  s += box(30, 525, 840, 70, ['r = mv/BQ and f = BQ/2πm.', 'A faster particle has a larger radius but the same period.'], { size: 18, weight: 600, lh: 28 });
  add('01-circular-path-in-field',
    svg(900, 620, 'A charged particle in a magnetic field', s),
    'A positively charged particle moves anticlockwise on a circular path in a uniform magnetic field that points into the page, shown by crosses. At the bottom of the circle its velocity v points right and the force F points up towards the centre. The force is perpendicular to the velocity, so the speed is constant. The radius is r = mv/BQ.',
    'A magnetic force perpendicular to the velocity does no work, so a charged particle keeps a constant speed and moves in a circle of radius r = mv/BQ.',
    '## Charged particles in a magnetic field');
}
