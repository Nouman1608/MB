import { C, svg, panel, t, tl, line, dot, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-alevel-physics-estimation-of-physical-quantities');
export { slug, figures };

// 01 order of magnitude of an estimate on a log scale
{
  const x5 = 140, per = 300, X = (lg) => x5 + (lg - 5) * per; // lg = log10 of the value
  const y = 390;
  let s = panel(30, 110, 840, 400);
  s += tl(450, 160, ['Kinetic energy of a car on a motorway:', 'm ≈ 1200 kg, v ≈ 30 m s⁻¹, so Ek = ½ × 1200 × 30² = 5.4 × 10⁵ J', '5.4 is above 3.16, so the order of magnitude is 10⁶ J'], { size: 18, weight: 700, anchor: 'middle' }, 28);
  s += line(x5 - 40, y, X(7) + 40, y, C.ink, 4);
  for (const [lg, lab] of [[5, '10⁵ J'], [6, '10⁶ J'], [7, '10⁷ J']]) s += line(X(lg), y - 14, X(lg), y + 14, C.ink, 4) + t(X(lg), y + 44, lab, { size: 20, weight: 700, anchor: 'middle' });
  // crossover at 3.16 x 10^5 and 3.16 x 10^6
  for (const lg of [5.5, 6.5]) s += line(X(lg), y - 22, X(lg), y + 22, C.rust, 3) + t(X(lg), y + 66, lg === 5.5 ? '3.16 × 10⁵' : '3.16 × 10⁶', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
  s += t(X(5.5), y + 88, 'crossover', { size: 15, anchor: 'middle', fill: C.rust });
  // the estimate
  const lgv = Math.log10(5.4e5);
  s += dot(X(lgv), y, C.mustard, 11) + t(X(lgv), y - 34, '5.4 × 10⁵ J', { size: 18, weight: 700, anchor: 'middle' });
  s += ray(X(lgv) + 16, y - 22, X(6) - 12, y - 22, C.tealDark, 3.5);
  s += box(30, 525, 840, 90, ['Below 3.16 × 10ⁿ the order of magnitude is 10ⁿ; above it, 10ⁿ⁺¹.', 'Always state the estimated values and the relationship used.'], { size: 17, weight: 600, lh: 30 });
  add('01-order-of-magnitude',
    svg(900, 640, 'Rounding an estimate to an order of magnitude', s),
    'A logarithmic scale with marks at 10⁵ J, 10⁶ J and 10⁷ J and crossover marks at 3.16 × 10⁵ and 3.16 × 10⁶. The kinetic energy of a motorway car, ½ × 1200 × 30² = 5.4 × 10⁵ J, sits above the 3.16 × 10⁵ crossover, so its order of magnitude is 10⁶ J.',
    'On a log scale an estimate above 3.16 × 10ⁿ has order of magnitude 10ⁿ⁺¹: 5.4 × 10⁵ J is of order 10⁶ J.',
    '## Orders of magnitude');
}
