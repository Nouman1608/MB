import { C, svg, panel, t, line, dash, dot, box, dim, curve, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-analogue-signal-processing');
export { slug, figures };

// 01 LC resonance curves
{
  const ox = 110, oy = 460, sx = 330, hi = 270, lo = 150;
  const g = (Q) => (x) => 1 / Math.sqrt(1 + Q * Q * (x - 1 / x) ** 2);
  const Qh = 6, Ql = 2;
  let s = panel(30, 110, 840, 420);
  s += baseAxes(ox, oy, 700, 330, 'f', 'V');
  s += curve(g(Ql), 0.12, 2.05, ox, oy, sx, lo, C.tealDark, 4.5, 160);
  s += curve(g(Qh), 0.12, 2.05, ox, oy, sx, hi, C.rust, 4.5, 400);
  s += dash(ox + sx, oy, ox + sx, oy - hi, C.muted, 2);
  s += line(ox + sx, oy, ox + sx, oy + 8, C.ink, 2.5) + t(ox + sx, oy + 30, 'f₀', { size: 18, weight: 700, anchor: 'middle' });
  // 0.71 level on the tall curve: find the two frequencies
  const lvl = 1 / Math.SQRT2;
  const solve = (a, b) => { for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if ((g(Qh)(a) - lvl) * (g(Qh)(m) - lvl) <= 0) b = m; else a = m; } return (a + b) / 2; };
  const x1 = solve(0.6, 1), x2 = solve(1, 1.6), yl = oy - lvl * hi;
  s += dash(ox, yl, ox + x2 * sx + 30, yl, C.muted, 2);
  s += t(ox - 8, yl + 6, '0.71', { size: 16, weight: 700, anchor: 'end' });
  s += dim(ox + x1 * sx, yl + 22, ox + x2 * sx, yl + 22, '', { color: C.ink });
  s += t(ox + x2 * sx + 26, yl + 28, 'f<tspan baseline-shift="sub" font-size="0.7em">B</tspan>', { size: 18, weight: 700 });
  s += t(ox - 8, oy - hi + 6, '1', { size: 16, weight: 700, anchor: 'end' });
  s += t(ox + 560, 180, 'higher Q: narrow band, good selectivity', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' });
  s += t(ox + 560, 205, 'lower Q: broad band, passes more frequencies', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
  s += box(30, 545, 840, 70, ['f₀ = 1/(2π√(LC)); Q = f₀/f<tspan baseline-shift="sub" font-size="0.7em">B</tspan>, with f<tspan baseline-shift="sub" font-size="0.7em">B</tspan> measured between the 50% energy points.', 'On a voltage axis those points sit at 0.71 of the peak voltage.'], { size: 17, weight: 600, lh: 28 });
  add('01-lc-resonance',
    svg(900, 640, 'LC resonance filter response', s),
    'Graph of voltage against frequency for an LC filter showing two resonance curves that peak at the resonant frequency f₀. The tall narrow curve has a higher Q and a narrow bandwidth f_B measured at 0.71 of the peak voltage. The lower broad curve has a lower Q and passes a wider band of frequencies.',
    'A resonance curve peaks at f₀; the bandwidth f_B is measured between the 0.71 voltage points, and Q = f₀/f_B.',
    '## LC resonance filters');
}
