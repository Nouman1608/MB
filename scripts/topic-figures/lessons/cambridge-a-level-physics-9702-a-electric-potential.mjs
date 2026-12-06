import { C, svg, panel, t, dash, dot, rt, baseAxes, make, P, fcurve, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-electric-potential');
export { slug, figures };
{
  const g = (px, title, f, lab, k) => {
    const ox = px + 85, oy = 470, m = P(ox, oy, 95, 230);
    let b = panel(px, 110, 390, 430);
    b += baseAxes(ox, oy, 285, 300, 'distance', lab);
    b += fcurve(f, 0.9, 2.95, m, C.rust, 4.5, 200, 1.3);
    for (const r of [1, 2]) {
      const [x, y] = m(r, f(r));
      b += dash(x, oy, x, y, C.muted, 2) + dash(ox, y, x, y, C.muted, 2) + dot(x, y, C.mustard, 8);
    }
    b += t(m(1, 0)[0], oy + 28, 'r', { size: 18, weight: 700, anchor: 'middle' }) + t(m(2, 0)[0], oy + 28, '2r', { size: 18, weight: 700, anchor: 'middle' });
    b += t(ox - 14, m(1, f(1))[1] + 6, k[0], { size: 18, weight: 700, anchor: 'end' }) + t(ox - 14, m(2, f(2))[1] + 6, k[1], { size: 18, weight: 700, anchor: 'end' });
    b += rt(px + 195, 150, title, { size: 19, weight: 700, anchor: 'middle' });
    return b;
  };
  let b = g(40, 'V = Q/(4πε_{0}r)', (r) => 1 / r, 'V', ['V', 'V/2']);
  b += g(470, 'E = Q/(4πε_{0}r^{2})', (r) => 1 / (r * r), 'E', ['E', 'E/4']);
  b += t(450, 585, 'Doubling r halves V (1/r) but quarters E (1/r²).', { size: 19, weight: 600, anchor: 'middle' });
  add('01-v-and-e-against-r',
    svg(900, 615, 'Point charge: V and E against distance', b),
    'Two graphs for a point charge. Left: potential V against distance falls as 1 over r, so doubling r from r to 2r halves V from V to V over 2. Right: field strength E against distance falls as 1 over r squared, so doubling r quarters E from E to E over 4. Both curves are marked at r and 2r with dashed guide lines.',
    'For a point charge, V falls as 1/r and E as 1/r²: doubling the distance halves the potential but quarters the field strength.',
    '## Potential of a point charge');
}
