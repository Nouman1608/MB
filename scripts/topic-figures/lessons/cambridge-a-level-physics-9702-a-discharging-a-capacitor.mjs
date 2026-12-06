import { C, svg, panel, t, rt, poly, dash, dot, make, ax, P, fcurve, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-discharging-a-capacitor');
export { slug, figures };
{
  const ox = 130, oy = 470, m = P(ox, oy, 125, 300);
  let b = panel(30, 96, 840, 500);
  b += ax(ox, oy, 640, 330, 'time t', 'V (or Q, or I)');
  b += fcurve((x) => Math.exp(-x), 0, 5.1, m, C.rust, 4.5);
  b += poly([m(0, 1), m(1, 0)], C.muted, 2.5).replace('<polyline', '<polyline stroke-dasharray="8 6"');
  b += t(m(0.35, 0.8)[0] + 20, m(0.35, 0.8)[1] - 4, 'tangent at t = 0', { size: 16, fill: C.muted });
  const pts = [[0, 1, '0', 'V₀'], [1, Math.exp(-1), 'τ', '0.37 V₀'], [2, Math.exp(-2), '2τ', '0.14 V₀'], [3, Math.exp(-3), '3τ', '0.050 V₀']];
  for (const [x, y, xl, yl] of pts) {
    const [px, py] = m(x, y);
    if (x) b += dash(px, oy, px, py, C.muted, 2) + t(px, oy + 28, xl, { size: 18, weight: 700, anchor: 'middle' });
    b += dot(px, py, C.mustard, 8);
  }
  b += rt(m(0, 1)[0] - 12, m(0, 1)[1] + 6, 'V_{0}', { size: 18, weight: 700, anchor: 'end' });
  b += rt(m(1, 0.368)[0] + 18, m(1, 0.368)[1] - 14, '0.37 V_{0} at t = τ', { size: 17, weight: 700 });
  b += rt(m(2, 0.135)[0] + 16, m(2, 0.135)[1] - 22, '0.14 V_{0} at 2τ', { size: 17, weight: 700 });
  b += rt(m(3, 0.0498)[0] + 14, m(3, 0.0498)[1] - 30, '0.050 V_{0} at 3τ', { size: 17, weight: 700 });
  const [hx, hy] = m(0.693, 0.5);
  b += dash(ox, hy, hx, hy, C.muted, 2) + dash(hx, hy, hx, oy, C.muted, 2) + dot(hx, hy, C.tealDark, 8);
  b += rt(ox - 12, hy + 6, 'V_{0}/2', { size: 17, weight: 700, anchor: 'end' });
  b += t(hx + 22, hy - 12, 't½ = 0.693τ', { size: 17, weight: 700, fill: C.tealDark });
  b += rt(520, 200, 'V = V_{0}e^{−t/RC}', { size: 22, weight: 700 }) + t(520, 232, 'τ = RC', { size: 20, weight: 700 });
  b += t(520, 262, 'V, Q and I share the same τ', { size: 16, fill: C.muted });
  add('01-exponential-decay-fractions',
    svg(900, 610, 'Discharging a capacitor: exponential decay', b),
    'Graph of p.d. against time for a capacitor discharging through a resistor: an exponential decay from V0. The curve passes through 0.37 V0 at time tau, 0.14 V0 at 2 tau and 0.050 V0 at 3 tau, and reaches half of V0 at the half-life of 0.693 tau. A dashed tangent at t equals 0 meets the time axis at tau.',
    'The V–t graph for discharge falls to 0.37 of its starting value after one time constant τ = RC, with a half-life of 0.693τ; the tangent at t = 0 meets the time axis at τ.',
    '## The time constant τ = RC');
}
