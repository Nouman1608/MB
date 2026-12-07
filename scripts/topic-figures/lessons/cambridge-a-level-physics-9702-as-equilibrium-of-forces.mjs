import { C, svg, panel, t, rt, ray, dash, line, make, rect, shade, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-equilibrium-of-forces');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'See-saw balanced about its centre pivot', { size: 19, weight: 700, anchor: 'middle' });
  b += rect(150, 340, 600, 16, C.sand, C.olive, 3);
  b += shade([[450, 356], [420, 402], [480, 402]], C.rockDark, 1);
  b += ray(250, 262, 250, 336, C.rust, 5) + t(250, 244, '300 N', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  b += ray(600, 237, 600, 336, C.rust, 5) + t(600, 219, '400 N', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  b += dash(250, 358, 250, 428, C.muted, 2) + dash(600, 358, 600, 428, C.muted, 2);
  b += dash(450, 404, 450, 432, C.muted, 2);
  b += ray(440, 425, 254, 425, C.ink, 2.5) + ray(254, 425, 440, 425, C.ink, 2.5);
  b += ray(460, 425, 596, 425, C.ink, 2.5) + ray(596, 425, 460, 425, C.ink, 2.5);
  b += t(350, 418, '1.5 m', { size: 16, weight: 700, anchor: 'middle' }) + t(525, 418, '1.125 m', { size: 16, weight: 700, anchor: 'middle' });
  b += t(250, 465, 'anticlockwise moment', { size: 15, weight: 700, anchor: 'middle' }) + t(250, 488, '300 × 1.5 = 450 N m', { size: 16, anchor: 'middle' });
  b += t(600, 465, 'clockwise moment', { size: 15, weight: 700, anchor: 'middle' }) + t(600, 488, '400 × 1.125 = 450 N m', { size: 16, anchor: 'middle' });
  add('01-seesaw-principle-of-moments',
    svg(900, 560, 'Principle of moments on a see-saw', b),
    'A horizontal plank balanced on a central pivot. A 300 N downward force acts 1.5 m to the left of the pivot and a 400 N downward force acts 1.125 m to the right. Both moments are 450 N m.',
    'A 300 N child 1.5 m from the pivot balances a 400 N child 1.125 m on the other side: the anticlockwise and clockwise moments are both 450 N m.',
    '## The principle of moments');
}
