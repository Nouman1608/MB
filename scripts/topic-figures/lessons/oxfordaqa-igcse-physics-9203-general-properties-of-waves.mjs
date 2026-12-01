import { C, svg, panel, t, tl, line, path, ray, dim, dash, sine, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-general-properties-of-waves');
export { slug, figures };

// 01 transverse and longitudinal waves
{
  // transverse
  const x1 = 60, lam = 170, y0 = 290, am = 55;
  let a = dash(x1, y0, x1 + 2 * lam + 10, y0, C.muted, 2) + path(sine(x1, x1 + 2 * lam, y0, am, lam), { stroke: C.rust, w: 4 });
  a += dim(x1 + lam / 4, 200, x1 + lam / 4 + lam, 200, '', { color: C.tealDark }) + t(x1 + lam / 4 + lam / 2, 190, 'wavelength λ', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  a += dim(x1 + lam / 4, y0, x1 + lam / 4, y0 - am + 2, '', { color: C.olive }) + t(x1 + lam / 4, 224, 'amplitude', { size: 16, weight: 700, anchor: 'middle', fill: C.olive });
  a += t(x1 + 4, y0 + 24, 'rest line', { size: 14, fill: C.muted });
  a += ray(80, 390, 380, 390, C.ink, 4) + t(230, 378, 'energy transfer', { size: 17, weight: 700, anchor: 'middle' });
  a += t(235, 428, 'oscillations at right angles to it', { size: 17, anchor: 'middle', fill: C.muted });
  // longitudinal
  const xl = 500, lamL = 160, yc = 290;
  let b = '';
  for (let n = 0; n <= 22; n++) { const x = n * 14; b += line(xl + x + 9 * Math.sin((2 * Math.PI * x) / lamL), yc - 24, xl + x + 9 * Math.sin((2 * Math.PI * x) / lamL), yc + 30, C.ink, 3.5); }
  b += dim(xl + lamL / 2, 225, xl + lamL / 2 + lamL, 225, '', { color: C.tealDark }) + t(xl + lamL, 215, 'wavelength λ', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(xl + lamL / 2, 250, 'compression', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }) + t(xl + lamL, 345, 'rarefaction', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
  b += ray(510, 390, 810, 390, C.ink, 4) + t(660, 378, 'energy transfer', { size: 17, weight: 700, anchor: 'middle' });
  b += t(665, 428, 'oscillations along it', { size: 17, anchor: 'middle', fill: C.muted });
  add('01-transverse-longitudinal',
    svg(900, 580,'Transverse and longitudinal waves',
      panel(30, 110, 410, 340) + t(235, 145, 'Transverse', { size: 20, weight: 700, anchor: 'middle' }) + a +
      panel(460, 110, 410, 340) + t(665, 145, 'Longitudinal', { size: 20, weight: 700, anchor: 'middle' }) + b +
      box(30, 468, 840, 90, ['Wave speed (m/s) = frequency (Hz) × wavelength (m): v = f × λ', 'Period T = 1 ÷ f. Waves carry energy, not matter.'], { size: 18, lh: 30 })),
    'Left: a transverse wave drawn as a sine curve with wavelength between adjacent crests and amplitude from the rest line to a crest; the oscillations are at right angles to the direction of energy transfer. Right: a longitudinal wave drawn as particles bunched into compressions and spread apart in rarefactions, with the oscillations along the direction of energy transfer.',
    'In a transverse wave the oscillations are perpendicular to the energy transfer; in a longitudinal wave they are parallel to it.',
    '## The wave terms (statement g)');
}
