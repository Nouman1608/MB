import { C, svg, panel, t, rt, ray, dash, line, make, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-physical-quantities');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'A quantity is a number multiplied by a unit', { size: 19, weight: 700, anchor: 'middle' });
  const x0 = 100, k = 14;
  b += rect(x0, 215, 45 * k, 26, C.sand, C.olive, 3) + t(x0 + 22.5 * k, 233, 'rod of length l', { size: 16, weight: 700, anchor: 'middle' });
  b += rect(x0, 262, 50 * k, 44, '#ffffff', C.ink, 2.5);
  for (let c = 0; c <= 50; c += 5) b += line(x0 + c * k, 262, x0 + c * k, 262 + (c % 10 === 0 ? 20 : 12), C.ink, 2.5) + t(x0 + c * k, 332, String(c), { size: 15, weight: 700, anchor: 'middle' });
  b += t(x0 + 50 * k + 10, 332, 'cm', { size: 15, weight: 700 });
  b += dash(x0 + 45 * k, 241, x0 + 45 * k, 262, C.muted, 2);
  b += t(450, 392, 'l = 0.45 m  means  l = 0.45 × (1 m)', { size: 19, weight: 700, anchor: 'middle' });
  b += t(250, 440, 'l / m = 0.45', { size: 18, weight: 700, anchor: 'middle' }) + t(450, 440, 'l / cm = 45', { size: 18, weight: 700, anchor: 'middle' }) + t(650, 440, 'l / mm = 450', { size: 18, weight: 700, anchor: 'middle' });
  b += t(450, 480, 'the unit is a multiplying factor, so a table heading or axis label such as l / cm is a pure number', { size: 14, fill: C.muted, anchor: 'middle' });
  add('01-number-times-unit',
    svg(900, 560, 'Quantity equals number times unit', b),
    'A rod of length 45 centimetres is drawn above a ruler marked from 0 to 50 centimetres. Below it the length is written as 0.45 metres, and as the pure numbers 0.45, 45 and 450 when divided by metre, centimetre and millimetre.',
    'A quantity is a number multiplied by a unit: l = 0.45 m means l / m = 0.45, l / cm = 45 and l / mm = 450.',
    '## A quantity is a number multiplied by a unit');
}
