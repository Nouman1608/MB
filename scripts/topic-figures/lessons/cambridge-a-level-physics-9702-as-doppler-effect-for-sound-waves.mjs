import { C, svg, panel, t, rt, poly, ray, dot, line, make, circ, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-doppler-effect-for-sound-waves');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'Wavefronts from a source moving towards the right', { size: 19, weight: 700, anchor: 'middle' });
  const xs = 440, ys = 330, lam = 36, d = 14.4;
  for (let k = 1; k <= 4; k++) b += circ(xs - k * d, ys, k * lam, 'none', C.blue, 3);
  b += ray(452, ys, 505, ys, C.rust, 4.5);
  b += dot(xs, ys, C.mustard, 10);
  b += tag(478, ys + 40, 'v_{s}', { size: 18, fill: C.rust });
  b += t(600, 270, 'Ahead of the source:', { size: 17, weight: 700 });
  b += t(600, 296, 'wavefronts closer together,', { size: 16 });
  b += t(600, 320, 'shorter wavelength,', { size: 16 });
  b += t(600, 344, 'higher observed frequency', { size: 16 });
  b += t(50, 270, 'Behind it:', { size: 17, weight: 700 });
  b += t(50, 296, 'spread out,', { size: 16 });
  b += t(50, 320, 'longer wavelength,', { size: 16 });
  b += t(50, 344, 'lower frequency', { size: 16 });
  b += t(450, 510, 'Each circle was emitted from the source position where its centre lies.', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-moving-source-wavefronts',
    svg(900, 560, 'Doppler effect wavefronts', b),
    'Four circular wavefronts of different sizes whose centres lie progressively further left. A source dot at the right of the pattern moves to the right with a velocity arrow. The circles are bunched together on the right side and spread out on the left.',
    'The source moves towards the observer between emissions, so the wavefronts ahead are closer together (shorter observed wavelength, higher frequency) and those behind are spread out (longer wavelength, lower frequency).',
    '## Why the observed frequency changes');
}
