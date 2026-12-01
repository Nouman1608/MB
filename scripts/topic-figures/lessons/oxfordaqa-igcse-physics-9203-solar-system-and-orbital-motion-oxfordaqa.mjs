import { C, svg, panel, t, tl, circ, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-solar-system-and-orbital-motion-oxfordaqa');
export { slug, figures };

// 01 gravity as the centripetal force
{
  const cx = 260, cy = 295;
  const orbit = (r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.muted}" stroke-width="2" stroke-dasharray="7 6"/>`;
  let a = orbit(80) + orbit(150) + circ(cx, cy, 36, '#cfe3ee', C.ink, 3) + t(cx, cy + 6, 'Earth', { size: 16, weight: 700, anchor: 'middle' });
  // inner satellite
  a += circ(cx, cy - 80, 9, C.mustard, C.ink, 2.5) + ray(cx + 10, cy - 80, cx + 105, cy - 80, C.tealDark, 4.5) + ray(cx, cy - 70, cx, cy - 40, C.rust, 4.5);
  // outer satellite
  a += circ(cx, cy - 150, 9, C.mustard, C.ink, 2.5) + ray(cx + 10, cy - 150, cx + 70, cy - 150, C.tealDark, 4.5) + ray(cx, cy - 140, cx, cy - 118, C.rust, 3);
  a += t(cx + 40, cy - 90, 'velocity', { size: 15, weight: 700, fill: C.tealDark }) + t(cx + 22, cy - 162, 'velocity', { size: 15, weight: 700, fill: C.tealDark });
  a += ray(40, 146, 90, 146, C.tealDark, 4) + t(98, 152, 'velocity', { size: 15, weight: 700, fill: C.tealDark }) + ray(40, 176, 90, 176, C.rust, 4) + t(98, 182, 'gravity', { size: 15, weight: 700, fill: C.rust });
  const lines = ['1. Gravity provides the', '    centripetal force.', '2. It acts towards the centre,', '    at right angles to the motion.', '3. It changes the direction of', '    the motion, not the speed.', '4. A changing velocity means', '    acceleration towards the centre.'];
  add('01-orbit-forces',
    svg(900, 620, 'Why an orbit needs a force', panel(20, 110, 480, 360) + a + panel(520, 110, 360, 360) + t(540, 148, 'The reasoning chain', { size: 19, weight: 700 }) + tl(540, 185, lines, { size: 17 }, 31) +
      box(20, 485, 860, 115, ['Further from the centre: weaker gravity, lower orbital speed, longer period.', 'Closer to the centre: stronger gravity, higher orbital speed, shorter period.'], { size: 17, lh: 32 })),
    'A satellite in a circular orbit around the Earth. The velocity arrow points along the tangent and the gravity arrow points towards the centre, at right angles to the motion. The inner orbit is drawn with a longer velocity arrow, for higher speed, and a longer gravity arrow, for stronger gravity, than the outer orbit.',
    'Gravity acts towards the centre and changes the direction of the velocity, so the satellite accelerates towards the centre.',
    '## Why an orbit needs a force (3.8.2 d, e)');
}
