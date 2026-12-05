import { C, svg, panel, t, line, ray, dim, path, sine, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-longitudinal-and-transverse-waves-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 840, 480);
  // transverse
  b += t(60, 145, 'Transverse wave', { size: 19, weight: 700 });
  b += path(sine(150, 760, 235, 40, 240), { stroke: C.rust, w: 4 });
  b += line(150, 235, 780, 235, C.muted, 1.5);
  b += dim(110, 195, 110, 275, '', { color: C.tealDark });
  b += t(60, 305, 'oscillation at 90° to travel', { size: 16, weight: 700, fill: C.tealDark });
  b += ray(520, 160, 760, 160, C.ink, 3.5);
  b += t(640, 150, 'direction of energy travel', { size: 16, weight: 700, anchor: 'middle' });
  // longitudinal
  b += line(60, 330, 840, 330, C.panelEdge, 2);
  b += t(60, 365, 'Longitudinal wave', { size: 19, weight: 700 });
  const lam = 240, k = (2 * Math.PI) / lam, a = 30;
  let parts = '';
  for (let u = 130; u <= 780; u += 10) {
    const x = u - a * Math.sin(k * (u - 250));
    parts += line(x.toFixed(1), 395, x.toFixed(1), 445, C.tealDark, 3);
  }
  b += parts;
  b += ray(520, 380, 760, 380, C.ink, 3.5) + t(640, 370, 'direction of energy travel', { size: 16, weight: 700, anchor: 'middle' });
  b += t(250, 470, 'compression', { size: 15, weight: 700, anchor: 'middle' }) + t(370, 470, 'rarefaction', { size: 15, weight: 700, anchor: 'middle' }) + t(490, 470, 'compression', { size: 15, weight: 700, anchor: 'middle' });
  b += dim(250, 495, 490, 495, 'λ', { color: C.rust, ly: 520, size: 20 });
  b += t(450, 560, 'Only transverse waves can be polarised.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-transverse-longitudinal',
    svg(900, 610, 'Transverse and longitudinal waves', b),
    'A transverse wave with the particle oscillation at 90 degrees to the direction of energy travel, above a longitudinal wave drawn as a row of particles bunched into compressions and spread into rarefactions, with the wavelength marked from one compression to the next.',
    'Transverse waves oscillate at 90 degrees to the direction of energy travel; longitudinal waves oscillate along it, giving compressions and rarefactions.',
    '## The one test that classifies a wave');
}
