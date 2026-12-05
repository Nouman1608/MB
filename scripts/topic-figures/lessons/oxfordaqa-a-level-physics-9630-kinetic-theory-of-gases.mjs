import { C, svg, panel, t, line, rect, ray, circ, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-kinetic-theory-of-gases');
export { slug, figures };

{
  let b = panel(30, 100, 840, 460);
  // container with a right-hand wall
  const x0 = 70, x1 = 520, y0 = 150, y1 = 450;
  b += rect(x0, y0, x1 - x0, y1 - y0, '#ffffff', C.ink, 4);
  b += line(x1, y0, x1, y1, C.rust, 9);
  b += t(x1 + 20, y0 + 40, 'wall', { size: 17, weight: 700, fill: C.rust });
  // molecules with random velocity arrows
  const mol = [[130, 200, 40, 25], [200, 330, -30, 30], [270, 210, 35, -30], [330, 390, 40, 10], [160, 410, -25, -30], [360, 230, -35, 20], [250, 280, 20, 35], [440, 190, 30, -15]];
  for (const [x, y, dx, dy] of mol) b += circ(x, y, 9, C.teal, C.ink, 2.5) + ray(x + dx * 0.2, y + dy * 0.2, x + dx, y + dy, C.ink, 2.5);
  // one molecule rebounding from the wall
  const hx = 505, hy = 330;
  b += circ(hx - 12, hy, 10, C.mustard, C.ink, 3);
  b += ray(hx - 80, hy - 40, hx - 22, hy - 4, C.rust, 3.5) + ray(hx - 22, hy + 4, hx - 80, hy + 40, C.rust, 3.5);
  b += t(hx - 100, hy - 50, 'before', { size: 15, weight: 700, anchor: 'end', fill: C.rust }) + t(hx - 100, hy + 60, 'after', { size: 15, weight: 700, anchor: 'end', fill: C.rust });
  b += t(295, 140, 'Molecules in random motion', { size: 18, weight: 700, anchor: 'middle' });
  // explanation
  const tx = 600;
  b += t(tx, 215, 'Pressure comes from the', { size: 15, weight: 700 }) + t(tx, 239, 'momentum changes of molecules', { size: 15, weight: 700 }) + t(tx, 263, 'rebounding from the walls.', { size: 15, weight: 700 });
  b += rt(tx, 330, 'pV = ⅓Nm(c_{rms})^{2}', { size: 20, weight: 700, fill: C.tealDark });
  b += rt(tx, 372, '½m(c_{rms})^{2} = 3kT/2', { size: 20, weight: 700, fill: C.tealDark });
  b += t(tx, 410, 'Mean kinetic energy depends only on', { size: 15 }) + t(tx, 430, 'the kelvin temperature, not the gas.', { size: 15 });
  b += t(450, 500, 'Ideal gas: no forces between molecules except in collisions, so all the internal energy is kinetic.', { size: 15, anchor: 'middle', fill: C.muted });
  b += t(450, 526, 'Assumptions include perfectly elastic collisions and negligible molecular volume.', { size: 15, anchor: 'middle', fill: C.muted });
  add('01-molecules-and-pressure',
    svg(900, 590, 'Kinetic theory: molecules and pressure', b),
    'A container of gas molecules moving in random directions. One molecule rebounds from the wall: its momentum changes, and these momentum changes give the pressure. The kinetic theory equation is pV = one third N m c-rms squared, and the mean kinetic energy of a molecule is half m c-rms squared = 3kT/2, which depends only on the kelvin temperature.',
    'In kinetic theory, pressure is caused by molecules changing momentum as they rebound from the walls; mean kinetic energy depends only on the kelvin temperature.',
    '## Explaining the gas laws with molecules');
}
