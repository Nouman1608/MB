import { C, svg, panel, t, tl, line, rect, circ, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-ionizing-radiation-from-the-nucleus');
export { slug, figures };

// 01 penetration of alpha, beta and gamma
{
  const lanes = [200, 285, 370];
  let a = rect(330, 160, 6, 250, C.cream, C.olive, 2) + rect(520, 160, 14, 250, '#c8ced6', C.ink, 2.5) + rect(700, 160, 38, 250, '#6b7280', C.ink, 2.5);
  a += t(333, 148, 'paper', { size: 17, weight: 700, anchor: 'middle' }) + t(527, 134, 'a few mm of', { size: 17, weight: 700, anchor: 'middle' }) + t(527, 154, 'aluminium', { size: 17, weight: 700, anchor: 'middle' }) + t(719, 148, 'thick lead', { size: 17, weight: 700, anchor: 'middle' });
  lanes.forEach((y) => { a += circ(70, y, 14, C.mustard, C.ink, 2.5); });
  a += t(100, 192, 'alpha', { size: 18, weight: 700, fill: C.rust }) + t(100, 277, 'beta', { size: 18, weight: 700, fill: C.rust }) + t(100, 362, 'gamma', { size: 18, weight: 700, fill: C.rust });
  a += ray(86, lanes[0], 324, lanes[0]);
  a += ray(86, lanes[1], 514, lanes[1]);
  a += ray(86, lanes[2], 696, lanes[2]) + ray(742, lanes[2], 850, lanes[2], C.rust, 2, '6 6');
  a += t(796, 394, 'reduced,', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }) + t(796, 412, 'not stopped', { size: 16, weight: 700, anchor: 'middle', fill: C.muted });
  const lines = [['α: helium nucleus, 2p + 2n. Strongest ionising power. Stopped by paper.', C.ink], ['β: fast electron from the nucleus. Moderate ionising power. Stopped by a few mm of aluminium.', C.ink], ['γ: electromagnetic radiation. Weakest ionising power. Reduced by thick lead or concrete.', C.ink]];
  add('01-alpha-beta-gamma',
    svg(900, 610, 'Alpha, beta and gamma', panel(20, 110, 860, 320) + a + panel(20, 445, 860, 140) + lines.map((l, i) => t(40, 485 + i * 40, l[0], { size: 17, weight: i === 99 ? 700 : 400 })).join('')),
    'Three radiation sources at the left. Alpha is stopped by paper, beta passes paper but is stopped by a few millimetres of aluminium, and gamma passes both and is reduced, not stopped, by thick lead. Below, alpha is a helium nucleus with strongest ionising power, beta a fast electron from the nucleus with moderate ionising power, and gamma electromagnetic radiation with weakest ionising power.',
    'The more strongly ionising the radiation, the less penetrating it is.',
    '## Alpha, beta and gamma (statements e and g)');
}
