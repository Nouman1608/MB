import { C, svg, panel, t, rt, ray, dash, dot, line, make, P, fcurve } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-transverse-and-longitudinal-waves');
export { slug, figures };
{
  let b = panel(30, 100, 840, 450);
  b += t(450, 134, 'Transverse', { size: 18, weight: 700, anchor: 'middle' });
  const m = P(110, 230, 1, 55);
  b += line(100, 230, 800, 230, C.muted, 1.5);
  b += fcurve((x) => Math.sin(2 * Math.PI * x / 200), 0, 690, m, C.rust, 4.5, 200);
  b += ray(600, 170, 740, 170, C.ink, 3.5) + t(670, 160, 'wave and energy travel', { size: 14, weight: 700, anchor: 'middle' });
  b += ray(160, 250, 160, 210, C.blue, 3) + ray(160, 210, 160, 250, C.blue, 3);
  b += t(176, 300, 'particles oscillate perpendicular to the energy transfer', { size: 15, weight: 700 }) + t(176, 322, 'crests and troughs', { size: 15 });
  b += line(60, 345, 840, 345, C.panelEdge, 2);
  b += t(450, 372, 'Longitudinal', { size: 18, weight: 700, anchor: 'middle' });
  const xs = []; for (let i = 0; i < 44; i++) xs.push(112 + 16 * i + 8 * Math.sin(2 * Math.PI * i / 10));
  xs.forEach((x, i) => { b += line(x, 405, x, 455, C.tealDark, 3); });
  for (const i of [5, 15, 25, 35]) b += t(xs[i], 396, 'C', { size: 15, weight: 700, anchor: 'middle', fill: C.rust });
  for (const i of [10, 20, 30, 40]) b += t(xs[i], 396, 'R', { size: 15, weight: 700, anchor: 'middle', fill: C.blue });
  b += ray(600, 482, 740, 482, C.ink, 3.5) + t(670, 508, 'wave and energy travel', { size: 14, weight: 700, anchor: 'middle' });
  b += t(110, 492, 'particles oscillate parallel to the energy transfer', { size: 15, weight: 700 }) + t(110, 516, 'C = compression, R = rarefaction', { size: 15 });
  add('01-transverse-and-longitudinal-compared',
    svg(900, 600, 'Transverse and longitudinal waves', b),
    'Two rows. The top row is a transverse wave drawn as a sine curve with particles moving up and down, perpendicular to the direction of travel. The bottom row is a longitudinal wave drawn as vertical lines bunched into compressions and spread into rarefactions, with particles moving along the direction of travel.',
    'In a transverse wave the particles oscillate perpendicular to the energy transfer (crests and troughs); in a longitudinal wave they oscillate parallel to it (compressions and rarefactions).',
    '## Comparing the two types');
}
