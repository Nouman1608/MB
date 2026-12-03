import { C, svg, panel, t, tl, circ, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-red-shift-and-the-expanding-universe');
export { slug, figures };

// 01 Doppler effect wavefronts
{
  const xs = 430, ys = 275, step = 30, shift = 10.5;
  let a = '';
  for (let k = 5; k >= 1; k--) a += `<circle cx="${(xs - shift * k).toFixed(1)}" cy="${ys}" r="${step * k}" fill="none" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  a += circ(xs, ys, 11, C.rust, C.ink, 3) + ray(452, ys, 600, ys, C.rust, 5) + t(545, ys - 14, 'source moving', { size: 16, weight: 700, fill: C.rust });
  a += tl(50, 262, ['Observer behind:', 'longer wavelength,', 'lower frequency'], { size: 17, weight: 700, fill: C.rust }, 26);
  a += tl(640, 345, ['Observer in front:', 'shorter wavelength,', 'higher frequency'], { size: 17, weight: 700, fill: C.tealDark }, 26);
  add('01-doppler-wavefronts',
    svg(900, 590, 'The Doppler effect', panel(20, 110, 860, 340) + a + box(20, 465, 860, 105, ['The wave speed does not change; wave speed = frequency × wavelength.', 'A source moving away gives a longer wavelength and lower frequency.', 'For light from distant galaxies this is red shift.'], { size: 17, lh: 28 })),
    'Circular wavefronts spreading from a source that moves to the right. The wavefronts are bunched together in front of the source, giving a shorter wavelength and higher frequency for an observer there, and spread out behind it, giving a longer wavelength and lower frequency.',
    'A moving source bunches the wavefronts ahead of it and spreads them out behind it.',
    '## Why the Doppler effect happens (3.8.3 a)');
}
