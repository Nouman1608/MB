import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-specific-heat-capacity-and-specific-latent-heat');
export { slug, figures };
{
  let b = panel(30, 100, 840, 470);
  b += t(450, 138, 'Heating 0.50 kg of ice at –15 °C to water at 40 °C', { size: 19, weight: 700, anchor: 'middle' });
  // x = energy supplied (constant power): 15750, 167000, 84000 -> total 266750 ; scale 640px
  const ox = 130, oy = 440, sx = 640 / 266750, ty = (th) => oy - 110 - th * 4.2; // theta 0 at oy-110
  b += ax(ox, oy, 700, 290, 'energy supplied / J (constant power)', 'θ / °C', { dy: 56 });
  const x1 = ox + 15750 * sx, x2 = ox + 182750 * sx, x3 = ox + 266750 * sx;
  b += poly([[ox, ty(-15)], [x1, ty(0)]], C.blue, 4.5) + poly([[x1, ty(0)], [x2, ty(0)]], C.rust, 4.5) + poly([[x2, ty(0)], [x3, ty(40)]], C.blue, 4.5);
  b += dot(ox, ty(-15), C.mustard, 8) + dot(x3, ty(40), C.mustard, 8);
  // tick labels on y
  for (const [v, l] of [[-15, '–15'], [0, '0'], [40, '40']]) b += line(ox - 6, ty(v), ox + 6, ty(v), C.ink, 2.5) + t(ox - 14, ty(v) + 6, l, { size: 16, weight: 700, anchor: 'end' });
  b += dash(ox + 6, ty(40), x3, ty(40), C.muted, 2);
  b += tag(x1 + 16, ty(0) + 40, 'Q_{1} = 15 750 J', { size: 16, anchor: 'start' });
  b += tag((x1 + x2) / 2, ty(0) - 16, 'Q_{2} = 167 000 J (melting)', { size: 16 });
  b += tag(x3 - 20, ty(0) + 40, 'Q_{3} = 84 000 J', { size: 16, anchor: 'end' });
  b += t(450, 540, 'sloping parts: Q = mcΔθ  ·  flat part: Q = mL  ·  total ≈ 2.7 × 10⁵ J', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-heating-curve-ice-to-water',
    svg(900, 600, 'Heating curve from ice to water', b),
    'Graph of temperature against energy supplied at constant power for 0.50 kg of ice at minus 15 degrees Celsius heated to water at 40 degrees Celsius. A sloping line carries the ice to 0 degrees using 15 750 J, a long flat line at 0 degrees for melting uses 167 000 J, and a final slope to 40 degrees uses 84 000 J.',
    'Warming uses Q = mcΔθ and melting uses Q = mL: 15 750 J to warm the ice, 167 000 J to melt it at 0 °C, then 84 000 J to warm the water, about 2.7 × 10⁵ J in total.',
    '## Reading a heating curve');
}
