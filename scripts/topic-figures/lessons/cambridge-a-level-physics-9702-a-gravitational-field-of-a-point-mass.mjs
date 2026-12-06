import { C, svg, panel, t, rt, poly, dash, dot, line, make, ax, P, fcurve, circ } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-gravitational-field-of-a-point-mass');
export { slug, figures };
{
  let b = panel(30, 100, 420, 460) + panel(470, 100, 400, 460);
  const ox = 90, oy = 470, m = P(ox, oy, 80, 250);
  b += t(240, 138, 'g against r', { size: 19, weight: 700, anchor: 'middle' });
  b += ax(ox, oy, 330, 300, 'distance r', 'g', { dy: 48 });
  b += fcurve((r) => 1 / (r * r), 1, 3.95, m, C.rust, 4.5, 200, 1.3);
  for (const [r, lab, xl] of [[1, 'g₀', 'R'], [2, 'g₀/4', '2R'], [3, 'g₀/9', '3R']]) {
    const [x, y] = m(r, 1 / (r * r));
    b += dash(x, oy, x, y, C.muted, 2) + (r > 1 ? dash(ox, y, x, y, C.muted, 2) : '') + dot(x, y, C.mustard, 8);
    b += t(x, oy + 28, xl, { size: 18, weight: 700, anchor: 'middle' });
    b += t(r === 1 ? x + 14 : ox - 12, r === 1 ? y - 10 : y + 6, lab, { size: 17, weight: 700, anchor: r === 1 ? 'start' : 'end' });
  }
  // g against 1/r^2: straight line through origin gradient GM
  const qx = 530, qy = 470, mm = P(qx, qy, 290, 250);
  b += t(670, 138, 'g against 1/r²', { size: 19, weight: 700, anchor: 'middle' });
  b += ax(qx, qy, 320, 300, '1/r²', 'g', { dy: 48 });
  b += poly([mm(0, 0), mm(1, 1)], C.rust, 4.5);
  for (const [u, lab, xl] of [[1, 'g₀', '1/R²'], [0.25, 'g₀/4', '1/(2R)²'], [1 / 9, 'g₀/9', '1/(3R)²']]) {
    const [x, y] = mm(u, u);
    b += dash(x, qy, x, y, C.muted, 2) + dash(qx, y, x, y, C.muted, 2) + dot(x, y, C.mustard, 8);
    b += t(qx - 12, y + 6, lab, { size: 16, weight: 700, anchor: 'end' });
    if (u === 1) b += t(x, qy + 28, xl, { size: 15, weight: 700, anchor: 'middle' });
  }
  b += rt(mm(0.1, 0.62)[0], mm(0.1, 0.62)[1], 'gradient = GM', { size: 18, weight: 700, fill: C.rust });
  b += rt(670, 546, 'g = GM/r², g = g_{0}(R/r)²', { size: 17, weight: 700, anchor: 'middle' });
  b += t(240, 546, 'r is measured from the centre', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-g-against-r-and-inverse-square',
    svg(900, 590, 'Field of a point mass', b),
    'Two graphs for the field of a point mass or sphere. Left: g against distance r from the centre starting at the surface value g0 at r equals R and falling as 1 over r squared to g0 over 4 at 2R and g0 over 9 at 3R. Right: g against 1 over r squared, a straight line through the origin with gradient GM.',
    'Outside a sphere g = GM/r²: g falls to g₀/4 at 2R and g₀/9 at 3R, and a graph of g against 1/r² is a straight line through the origin with gradient GM.',
    '## How g varies with distance');
}
