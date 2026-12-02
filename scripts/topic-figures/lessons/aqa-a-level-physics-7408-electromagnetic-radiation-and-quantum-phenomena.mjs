import { C, svg, panel, t, line, dash, dot, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-electromagnetic-radiation-and-quantum-phenomena');
export { slug, figures };

// 01 Ek(max) against f
{
  const ox = 200, oy = 330, f0 = 200, m = 0.5;
  const Y = (x) => oy - m * (x - f0); // x is px from ox
  let s = panel(30, 110, 840, 400);
  // axes
  s += line(ox, oy, ox + 620, oy, C.ink, 3) + `<polygon points="${ox + 626},${oy} ${ox + 608},${oy - 8} ${ox + 608},${oy + 8}" fill="${C.ink}"/>`;
  s += line(ox, 470, ox, 135, C.ink, 3) + `<polygon points="${ox},${127} ${ox - 8},${145} ${ox + 8},${145}" fill="${C.ink}"/>`;
  s += t(ox + 616, oy + 36, 'f', { size: 20, weight: 700, anchor: 'end' }) + t(ox + 14, 140, 'E<tspan baseline-shift="sub" font-size="0.7em">k(max)</tspan>', { size: 20, weight: 700 });
  // line from threshold upwards, dashed extrapolation back to the energy axis
  s += line(ox + f0, oy, ox + 590, Y(590), C.rust, 5);
  s += dash(ox, Y(0), ox + f0, oy, C.rust, 3);
  s += dot(ox + f0, oy, C.mustard, 8);
  s += line(ox + f0, oy, ox + f0, oy + 8, C.ink, 2.5) + t(ox + f0, oy + 32, 'f₀', { size: 20, weight: 700, anchor: 'middle' });
  s += t(ox - 10, Y(0) + 6, '−ϕ', { size: 20, weight: 700, anchor: 'end' });
  s += t(ox + 22, oy - 18, 'no emission below f₀', { size: 16, weight: 700, fill: C.olive });
  // gradient triangle below-right of the line
  const a = 330, b = 530;
  s += line(ox + a, Y(a) + 0, ox + b, Y(a), C.tealDark, 3) + line(ox + b, Y(a), ox + b, Y(b), C.tealDark, 3);
  s += t(ox + (a + b) / 2, Y(a) + 28, 'Δf', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' });
  s += t(ox + b + 14, (Y(a) + Y(b)) / 2 + 6, 'ΔE', { size: 18, weight: 700, fill: C.tealDark });
  s += t(ox + 360, Y(300) - 46, 'gradient = h', { size: 20, weight: 700, fill: C.rust, anchor: 'end' });
  s += box(30, 525, 840, 95, ['E<tspan baseline-shift="sub" font-size="0.7em">k(max)</tspan> = hf − ϕ: a straight line with gradient h and f-intercept f₀ = ϕ/h.', 'Extrapolated, it meets the energy axis at −ϕ. No emission below f₀, however intense.'], { size: 17, weight: 600, lh: 30 });
  add('01-photoelectric-graph',
    svg(900, 645, 'Photoelectric effect: Ek(max) against f', s),
    'Graph of maximum kinetic energy of photoelectrons against light frequency. A straight line starts at the threshold frequency f₀ on the frequency axis and rises with gradient h. Extrapolated back as a dashed line it meets the energy axis at minus the work function ϕ. No electrons are emitted below f₀.',
    'The photoelectric graph of Ek(max) against f is a straight line with gradient h, frequency intercept f₀ and an extrapolated energy intercept of −ϕ.',
    '## The photoelectric effect');
}
