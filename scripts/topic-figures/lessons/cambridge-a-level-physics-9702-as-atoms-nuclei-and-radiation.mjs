import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, rect, circ } from '../cam-phys-helpers.mjs';
import { bez } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-atoms-nuclei-and-radiation');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'α-particle scattering by a thin gold foil (in a vacuum)', { size: 19, weight: 700, anchor: 'middle' });
  b += rect(438, 175, 28, 265, C.sand, C.olive, 2.5);
  b += t(452, 166, 'thin gold foil', { size: 16, weight: 700, anchor: 'middle' });
  for (const y of [240, 350]) b += circ(452, y, 4, C.rust, C.ink, 1.5);
  const arrowAt = (pts, col) => { const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1]; return poly(pts, col, 3.5) + ray(x1, y1, x2, y2, col, 3.5); };
  b += arrowAt([[80, 190], [440, 190], [830, 190]], C.tealDark);
  b += arrowAt([...bez([80, 262], [380, 262], [500, 270], [830, 345], 40)], C.tealDark);
  b += arrowAt([...bez([80, 372], [330, 372], [440, 372], [452, 405], 24), ...bez([452, 405], [458, 445], [340, 470], [250, 488], 24)], C.blue);
  b += t(830, 172, 'most pass straight through', { size: 16, weight: 700, anchor: 'end' });
  b += t(830, 380, 'or are deflected slightly', { size: 16, weight: 700, anchor: 'end' });
  b += t(90, 168, 'α-particle beam', { size: 16, weight: 700 });
  b += t(90, 512, 'very few deflect through a large angle', { size: 16, weight: 700, fill: C.blue });
  b += line(462, 354, 500, 392, C.ink, 2);
  b += t(506, 398, 'nucleus: tiny, positive,', { size: 15 }) + t(506, 418, 'holds most of the mass', { size: 15 });
  add('01-alpha-scattering-gold-foil',
    svg(900, 560, 'α-particle scattering', b),
    'A beam of alpha particles travels from the left towards a thin vertical gold foil containing small nuclei. One path passes straight through, one is deflected slightly after passing close to a nucleus, and one is repelled through a large angle and turns back.',
    'Most α-particles pass straight through or are deflected slightly, so the atom is mostly empty space; the very few that are deflected through large angles were repelled by a tiny, concentrated, positive nucleus.',
    '## The α-particle scattering experiment');
}
