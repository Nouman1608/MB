import { C, svg, panel, t, line, circ, ray, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-moving-charges-in-a-magnetic-field');
export { slug, figures };

{
  let b = panel(30, 100, 840, 480);
  // field into the page: crosses
  for (let x = 90; x <= 810; x += 60) for (let y = 200; y <= 440; y += 60) if (!(x < 420 && y < 280)) b += line(x - 6, y - 6, x + 6, y + 6, C.panelEdge, 2) + line(x - 6, y + 6, x + 6, y - 6, C.panelEdge, 2);
  const px = 560, py = 320; // common starting point, charge moving up the page
  const small = 70, big = 135;
  for (const r of [big, small]) b += `<circle cx="${px - r}" cy="${py}" r="${r}" fill="none" stroke="${r === big ? C.tealDark : C.rust}" stroke-width="4.5"/>`;
    b += circ(px, py, 11, C.mustard, C.ink, 3);
  b += ray(px, py - 12, px, py - 70, C.ink, 4) + t(px + 14, py - 50, 'v', { size: 20, weight: 700 });
  b += ray(px - 14, py, px - 58, py, C.ink, 4) + t(px - 40, py + 26, 'F', { size: 20, weight: 700, anchor: 'middle' });
  b += line(50, 200, 85, 200, C.tealDark, 4.5) + t(95, 206, 'faster: larger radius', { size: 17, weight: 700, fill: C.tealDark });
  b += line(50, 236, 85, 236, C.rust, 4.5) + t(95, 242, 'slower: smaller radius', { size: 17, weight: 700, fill: C.rust });
  b += t(80, 150, 'positive charge, field into the page', { size: 17, weight: 700, fill: C.muted });
  b += rt(450, 535, 'r = mv/(BQ)      T = 2πm/(BQ), the same for both', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' });
  b += t(450, 562, 'The force is the centripetal force and is perpendicular to v, so it does no work.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-circular-path',
    svg(900, 610, 'A charge moving in a magnetic field', b),
    'A positive charge moving through a magnetic field directed into the page follows a circle, with the force towards the centre perpendicular to its velocity. A faster particle moves on a larger circle and a slower one on a smaller circle. The radius is mv over BQ and the period is 2 pi m over BQ, the same for both.',
    'A charged particle in a magnetic field moves in a circle of radius r = mv/(BQ); faster particles move in bigger circles with the same period.',
    '## Circular motion');
}
