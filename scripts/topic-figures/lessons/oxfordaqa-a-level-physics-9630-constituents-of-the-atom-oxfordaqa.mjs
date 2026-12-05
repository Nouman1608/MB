import { C, svg, panel, t, line, poly, ray, circ, rect, dash, rt, make } from '../oxa-phys-helpers.mjs';
import { badge } from '../style.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-constituents-of-the-atom-oxfordaqa');
export { slug, figures };

{
  const N = [320, 300];
  let b = panel(30, 100, 540, 440) + panel(590, 100, 280, 440);
  // thin gold foil
  b += rect(312, 150, 16, 310, C.mustard, C.ink, 2.5);
  b += t(320, 492, 'thin gold foil', { size: 17, weight: 700, anchor: 'middle' });
  // paths (all alpha particles)
  const path = (pts, last) => poly(pts.slice(0, -1), C.rust, 4) + ray(pts[pts.length - 2][0], pts[pts.length - 2][1], pts[pts.length - 1][0], pts[pts.length - 1][1], C.rust, 4);
  b += ray(70, 405, 530, 405, C.rust, 4) + ray(70, 445, 530, 445, C.rust, 4);
  b += path([[70, 265], [260, 265], [300, 252], [328, 220], [350, 180], [376, 142]]);
  b += path([[70, 298], [270, 298], [300, 297], [306, 310], [292, 328], [150, 372]]);
  b += circ(N[0], N[1], 9, C.ink, C.ink, 1) + t(N[0] + 16, N[1] + 6, '', {});
  b += t(352, 356, 'nucleus', { size: 17, weight: 700, fill: C.ink });
  b += line(330, 308, 350, 340, C.ink, 2);
  b += t(72, 244, 'alpha particles', { size: 17, weight: 700, fill: C.rust });
  b += badge(500, 425, 15, '1') + badge(395, 126, 15, '2') + badge(122, 372, 15, '3');
  b += t(300, 524, 'Alpha source, vacuum, detector counting at many angles', { size: 16, fill: C.muted, anchor: 'middle' });
  // conclusions
  b += t(730, 140, 'Observation → conclusion', { size: 18, weight: 700, anchor: 'middle' });
  const items = [['1', 'Most pass through,', 'little deflection', 'Atom is mostly', 'empty space', 190], ['2', 'A few large', 'deflections', 'Positive charge is in', 'a tiny volume', 700 === 0 ? 0 : 310], ['3', 'Very few turn back', 'through more than 90°', 'That volume holds', 'most of the mass', 430]];
  for (const [n, a1, a2, c1, c2, y] of items) {
    b += badge(620, y, 15, n);
    b += t(646, y - 4, a1, { size: 17, weight: 700 }) + t(646, y + 18, a2, { size: 17, weight: 700 });
    b += t(646, y + 46, '→ ' + c1, { size: 17, fill: C.tealDark }) + t(660, y + 68, c2, { size: 17, fill: C.tealDark });
  }
  add('01-rutherford-scattering',
    svg(900, 570, 'Rutherford scattering of alpha particles', b),
    'Alpha particles are fired in a vacuum at a thin gold foil, with a detector counting at many angles. Path 1: most pass through with little deflection, showing the atom is mostly empty space. Path 2: a few are deflected through large angles, showing positive charge is concentrated in a tiny volume. Path 3: very few turn back through more than 90 degrees, showing that volume holds most of the mass.',
    'Rutherford scattering: most alpha particles pass through, a few are deflected strongly and very few rebound, which points to a tiny, massive, positively charged nucleus.',
    '## Rutherford scattering as evidence');
}
