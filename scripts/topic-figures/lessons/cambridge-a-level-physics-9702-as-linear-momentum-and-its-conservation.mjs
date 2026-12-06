import { C, svg, panel, t, rt, ray, dash, line, make, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-linear-momentum-and-its-conservation');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'Perfectly inelastic collision: the objects stick together', { size: 19, weight: 700, anchor: 'middle' });
  const trolley = (x, y, w, lab, col) => rect(x, y, w, 60, col, C.ink, 3) + rt(x + w / 2, y + 38, lab, { size: 18, weight: 700, anchor: 'middle' });
  b += t(70, 190, 'before', { size: 17, weight: 700 }) + line(70, 280, 830, 280, C.ink, 3);
  b += trolley(250, 220, 100, 'm_{1}', C.sand) + trolley(520, 220, 80, 'm_{2}', C.teal);
  b += ray(250 + 50, 205, 250 + 140, 205, C.rust, 4.5) + rt(345, 192, 'u_{1}', { size: 17, weight: 700, fill: C.rust });
  b += ray(520 + 40, 205, 520 - 50, 205, C.blue, 4.5) + rt(520 - 5, 192, 'u_{2}', { size: 17, weight: 700, fill: C.blue });
  b += t(70, 345, 'after', { size: 17, weight: 700 }) + line(70, 435, 830, 435, C.ink, 3);
  b += rect(385, 375, 100, 60, C.sand, C.ink, 3) + rect(485, 375, 80, 60, C.teal, C.ink, 3) + rt(435, 413, 'm_{1}', { size: 18, weight: 700, anchor: 'middle' }) + rt(525, 413, 'm_{2}', { size: 18, weight: 700, anchor: 'middle' });
  b += ray(475, 360, 575, 360, C.ink, 4.5) + rt(525, 348, 'v', { size: 17, weight: 700, anchor: 'middle' });
  b += rt(450, 488, 'm_{1}u_{1} + m_{2}u_{2} = (m_{1} + m_{2})v     (signs show direction)', { size: 18, weight: 700, anchor: 'middle' });
  add('01-stick-together-collision',
    svg(900, 560, 'Perfectly inelastic collision', b),
    'Two trolleys of masses m1 and m2 approach each other with velocities u1 and u2 in the top row. In the bottom row they have joined and move together with velocity v. The equation of conservation of momentum is shown below.',
    'When two objects stick together, momentum is conserved: m₁u₁ + m₂u₂ = (m₁ + m₂)v, with signs showing direction; kinetic energy decreases.',
    '## Method for one-dimensional problems');
}
