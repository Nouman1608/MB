import { C, svg, panel, t, line, rect, circ, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-fields');
export { slug, figures };

const dashed = (s) => s.replace('/>', ' stroke-dasharray="7 5"/>');

// 01 field lines and equipotentials
{
  let s = panel(30, 110, 410, 380) + panel(460, 110, 410, 380);
  s += t(235, 145, 'Radial field (point mass)', { size: 20, weight: 700, anchor: 'middle' });
  s += t(665, 145, 'Uniform field (parallel plates)', { size: 20, weight: 700, anchor: 'middle' });
  const cx = 235, cy = 320;
  for (const r of [36, 48, 72, 144]) s += dashed(circ(cx, cy, r, 'none', C.tealDark, 2.5));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, c = Math.cos(a), sn = Math.sin(a);
    s += ray(cx + 150 * c, cy + 150 * sn, cx + 24 * c, cy + 24 * sn, C.rust, 3);
  }
  s += circ(cx, cy, 18, C.rock, C.ink, 3) + t(cx, cy + 6, 'M', { size: 16, weight: 700, anchor: 'middle' });
  // uniform
  const px0 = 500, px1 = 830;
  s += rect(px0, 190, px1 - px0, 10, C.rust, C.ink, 2) + rect(px0, 440, px1 - px0, 10, C.blue, C.ink, 2);
  s += t(px0 - 14, 200, '+', { size: 24, weight: 700, fill: C.rust, anchor: 'end' }) + t(px0 - 14, 452, '−', { size: 26, weight: 700, fill: C.blue, anchor: 'end' });
  for (const y of [252, 315, 378]) s += dashed(line(px0 + 12, y, px1 - 12, y, C.tealDark, 2.5));
  for (const x of [545, 620, 695, 770]) s += ray(x, 204, x, 434, C.rust, 3);
  s += box(30, 505, 840, 100, ['Field lines (arrows) show the force direction; equipotentials (dashed) are perpendicular to them.', 'Radial: concentric spheres, spacing increases outwards for equal steps of V.', 'Uniform: equally spaced planes. No work is done moving along an equipotential.'], { size: 17, weight: 600, lh: 28 });
  add('01-field-lines-equipotentials',
    svg(900, 630, 'Field lines and equipotentials', s),
    'Left: radial field around a point mass M. Solid arrows point inwards along radii; dashed concentric circles are equipotentials whose spacing increases outwards for equal steps of potential. Right: uniform field between a positive top plate and a negative bottom plate. Arrows run straight down from plus to minus and the dashed equipotentials are equally spaced horizontal planes.',
    'Equipotentials are perpendicular to field lines: concentric spheres whose spacing grows outwards in a radial field, and equally spaced planes in a uniform field.',
    '## Field lines and equipotentials');
}
