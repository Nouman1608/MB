import { C, svg, panel, t, rt, ray, dash, dot, line, make, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-stress-and-strain');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  b += t(450, 138, 'Stretching a wire', { size: 19, weight: 700, anchor: 'middle' });
  b += rect(150, 165, 120, 18, C.rockDark, C.ink, 2.5);
  b += line(210, 183, 210, 392, C.ink, 4);
  b += dash(170, 360, 250, 360, C.muted, 2.5);
  b += rect(190, 392, 40, 56, C.sand, C.olive, 3);
    b += line(280, 360, 280, 392, C.rust, 2.5) + line(270, 360, 290, 360, C.rust, 2.5) + line(270, 392, 290, 392, C.rust, 2.5) + dash(250, 392, 270, 392, C.muted, 2);
  b += ray(138, 185, 138, 358, C.ink, 2.5) + ray(138, 358, 138, 185, C.ink, 2.5) + t(126, 275, 'L', { size: 18, weight: 700, anchor: 'end' });
  b += t(296, 382, 'x', { size: 18, weight: 700, anchor: 'start', fill: C.rust }) + t(296, 412, '(exaggerated)', { size: 13, fill: C.muted, anchor: 'start' });
  b += ray(210, 452, 210, 498, C.rust, 4.5) + t(226, 480, 'load F', { size: 17, weight: 700, fill: C.rust, anchor: 'start' });
  b += t(330, 175, 'original length L = 1.80 m, diameter 0.46 mm', { size: 16, weight: 700 }) + t(330, 200, 'extension x = 2.4 mm under a load of 50 N', { size: 16, weight: 700 });
  b += t(330, 270, 'A = π(d / 2)², with d = 0.46 mm', { size: 16 }) + t(330, 298, 'stress = F / A = 3.01 × 10⁸ Pa', { size: 16 }) + t(330, 326, 'strain = x / L = 1.33 × 10⁻³', { size: 16 }) + t(330, 360, 'E = stress / strain = 2.3 × 10¹¹ Pa', { size: 18, weight: 700, fill: C.rust });
  add('01-wire-extension-young-modulus',
    svg(900, 580, 'Stress, strain and Young modulus', b),
    'A wire hanging from a clamp with a load on the end, labelled with its original length, a small extension, and the load. Beside it the stress, strain and Young modulus are worked out from the measurements.',
    'A wire of original length 1.80 m and diameter 0.46 mm extends 2.4 mm under 50 N: stress 3.01 × 10⁸ Pa, strain 1.33 × 10⁻³, Young modulus 2.3 × 10¹¹ Pa.',
    '## Stress, strain and the Young modulus');
}
