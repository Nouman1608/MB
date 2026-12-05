import { C, svg, panel, t, line, dash, poly, rect, ray, dim, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-moments');
export { slug, figures };

{
  const px = 450, by = 300; // pivot x, beam top y
  let b = panel(30, 100, 840, 460);
  b += rect(120, by, 660, 22, C.sand, C.ink, 3);
  b += poly([[px, by + 22], [px - 30, by + 80], [px + 30, by + 80]], C.ink, 3, C.rock);
  b += line(px - 90, by + 80, px + 90, by + 80, C.ink, 5);
  b += t(px, by + 108, 'pivot', { size: 17, weight: 700, anchor: 'middle' });
  // downward forces
  b += ray(250, by - 100, 250, by - 2, C.rust, 4.5) + rt(250, by - 112, 'F_{1}', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += ray(650, by - 100, 650, by - 2, C.tealDark, 4.5) + rt(650, by - 112, 'F_{2}', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  // distances
  b += dash(250, by + 22, 250, by + 140, C.muted, 2) + dash(650, by + 22, 650, by + 140, C.muted, 2);
  b += dim(250, by + 130, px, by + 130, '', { color: C.rust });
  b += dim(px, by + 130, 650, by + 130, '', { color: C.tealDark });
  b += rt(350, by + 160, 'd_{1}', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += rt(550, by + 160, 'd_{2}', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += rt(250, 150, 'anticlockwise moment F_{1}d_{1}', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += rt(650, 150, 'clockwise moment F_{2}d_{2}', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(450, 505, 'In equilibrium: resultant moment = 0, so total clockwise moment', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(450, 532, '= total anticlockwise moment (and the resultant force is 0).', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  add('01-principle-of-moments',
    svg(900, 590, 'The principle of moments', b),
    'A beam on a pivot with a downward force F1 at distance d1 to the left of the pivot, giving an anticlockwise moment, and a downward force F2 at distance d2 to the right, giving a clockwise moment. In equilibrium the resultant moment is zero, so the total clockwise moment equals the total anticlockwise moment, and the resultant force is zero.',
    'The principle of moments: in equilibrium the clockwise moments equal the anticlockwise moments.',
    '## The principle of moments');
}
