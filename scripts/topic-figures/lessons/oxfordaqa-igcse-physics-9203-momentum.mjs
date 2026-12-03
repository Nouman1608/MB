import { C, svg, panel, t, tl, line, rect, circ, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-momentum');
export { slug, figures };

// 01 rebound from a wall: sign of momentum
{
  let a = rect(520, 140, 22, 250, '#d9dfe6', C.ink, 3);
  for (let y = 150; y < 390; y += 18) a += line(542, y, 556, y + 12, C.ink, 1.5);
  a += t(531, 132, 'wall', { size: 17, weight: 700, anchor: 'middle' });
  a += t(50, 215, 'Before', { size: 20, weight: 700 }) + circ(340, 222, 24, C.mustard, C.ink, 3) + ray(372, 222, 504, 222, C.rust, 6) + t(440, 202, 'velocity +', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  a += t(50, 335, 'After', { size: 20, weight: 700 }) + circ(340, 342, 24, C.mustard, C.ink, 3) + ray(308, 342, 176, 342, C.tealDark, 6) + t(242, 322, 'velocity −', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  a += ray(300, 172, 440, 172, C.muted, 3).replace('marker-end="url(#ah)"', 'marker-end="url(#ah)"') + t(240, 178, 'positive', { size: 16, anchor: 'middle', fill: C.muted });
  a += tl(590, 225, ['The velocity reverses,', 'so the final momentum', 'has the opposite sign.'], { size: 18, weight: 600 }, 28);
  add('01-rebound',
    svg(900, 580, 'Momentum change in a rebound', panel(20, 110, 860, 300) + a + box(20, 425, 860, 130, ['Δp = final momentum − initial momentum', 'Size of Δp = m × (speed before + speed after)', 'Add the speeds; do not subtract them.'], { size: 18, lh: 34 })),
    'A ball moves towards a wall with positive velocity and rebounds with negative velocity. Because the velocity reverses, the final momentum has the opposite sign, and the size of the change in momentum is the mass times the sum of the speed before and the speed after.',
    'In a rebound the velocity reverses, so the change in momentum is found by adding the two speeds.',
    '## Rebounds: the change in momentum');
}
