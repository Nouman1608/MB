import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-photoelectric-effect');
export { slug, figures };
{
  let b = panel(30, 100, 840, 470);
  b += t(450, 138, 'Maximum kinetic energy against frequency', { size: 19, weight: 700, anchor: 'middle' });
  const ox = 150, oy = 330, u = 130, s = 0.45;
  b += `<line x1="${ox}" y1="${oy}" x2="${ox + 640}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${ox}" y1="${oy + 150}" x2="${ox}" y2="${oy - 160}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += t(ox + 640, oy + 40, 'frequency f', { size: 18, weight: 700, anchor: 'end' });
  b += rt(ox + 12, oy - 168, 'maximum kinetic energy ½mv_{max}²', { size: 17, weight: 700 });
  const lines = [[1.3, C.blue, 'A'], [2.2, C.rust, 'B']];
  for (const [f0, col, n] of lines) {
    const xs = ox + f0 * u, xe = ox + 4 * u, ye = oy - (4 - f0) * u * s;
    b += poly([[xs, oy], [xe, ye]], col, 4.5) + dash(ox, oy + f0 * u * s, xs, oy, col, 3);
    b += dot(xs, oy, col, 7);
    b += rt(xs - 6, oy - 14, 'f_{0}', { size: 16, weight: 700, fill: col, anchor: 'end' });
    b += t(ox - 12, oy + f0 * u * s + 6, '–Φ', { size: 16, weight: 700, fill: col, anchor: 'end' });
    b += t(xe + 10, ye + 6, 'metal ' + n, { size: 16, weight: 700, fill: col });
  }
  b += t(ox + 420, oy + 100, 'parallel lines: gradient = h for every metal', { size: 16, weight: 700, anchor: 'middle' });
  b += t(450, 548, 'the line is real only for f > f₀; the dashed part is extrapolation', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-maximum-ke-against-frequency',
    svg(900, 600, 'Photoelectric effect graph', b),
    'Graph of maximum kinetic energy against frequency with two parallel straight lines for metals A and B. Each line meets the frequency axis at its threshold frequency f0 and is extended by a dashed line back to the vertical axis at minus the work function. The gradient is h for both metals.',
    'Maximum kinetic energy against frequency is a straight line with gradient h, intercept f₀ on the frequency axis and intercept –Φ on the energy axis; different metals give parallel lines.',
    '## The Ek(max)–f graph');
}
