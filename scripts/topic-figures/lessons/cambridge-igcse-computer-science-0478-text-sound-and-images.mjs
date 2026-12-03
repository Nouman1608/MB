import { C, svg, t } from '../style.mjs';
import { box, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-text-sound-and-images';

// n bits -> 2^n colours; the bar length is the number of bits.
const depths = [1, 4, 8, 16, 24];
const fmt = (v) => v.toLocaleString('en-GB').replace(/,/g, ' ');
const expect = ['2', '16', '256', '65 536', '16 777 216'];
depths.forEach((n, i) => { if (fmt(2 ** n) !== expect[i]) throw new Error('bad power ' + n); });

let b = '';
b += t(40, 130, 'Colour depth', { size: 17, weight: 700, fill: C.muted });
b += t(200, 130, 'bar length = number of bits', { size: 15, fill: C.muted });
depths.forEach((n, i) => {
  const y = 150 + i * 56;
  b += t(40, y + 30, `${n}-bit`, { size: 21, weight: 700 });
  b += `<rect x="130" y="${y}" width="${n * 18}" height="40" rx="6" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  b += t(130 + n * 18 + 14, y + 29, `${fmt(2 ** n)} colours`, { size: 20, weight: 700 });
});
b += tc(450, 470, [['n bits per pixel give 2ⁿ colours', { size: 22, weight: 700 }]], {});
b += box(110, 500, 680, 110, [
  ['An artist needs 50 colours', { size: 20 }],
  ['5 bits give only 32 (2⁵), but 6 bits give 64 (2⁶),', { size: 18, weight: 400 }],
  ['so the colour depth must be at least 6 bits.', { size: 18, weight: 400 }],
], { fill: '#ffffff', edge: C.tealDark, lh: 30 });

export const figures = [{
  name: '01-colour-depth',
  after: '## Images',
  svg: svg(W, 650, 'Colour depth: bits per pixel', b, 'More bits per pixel, more colours, a larger file'),
  alt: 'Bars for colour depths: 1-bit gives 2 colours, 4-bit gives 16, 8-bit gives 256, 16-bit gives 65 536 and 24-bit gives 16 777 216. n bits per pixel give 2 to the power n colours. For 50 colours, 5 bits give only 32 but 6 bits give 64, so at least 6 bits are needed.',
  caption: 'Colour depth: n bits per pixel give 2ⁿ colours, so 50 colours need at least 6 bits.',
}];
