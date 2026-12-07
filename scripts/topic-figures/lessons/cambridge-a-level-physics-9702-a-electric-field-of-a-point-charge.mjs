import { C, svg, panel, t, rt, ray, dim, dash, dot, ax, make, P, fcurve, circ, line } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-electric-field-of-a-point-charge');
export { slug, figures };
{
  let b = panel(30, 110, 330, 440);
  // charged sphere with r measured from the centre
  const cx = 110, cy = 330;
  b += t(195, 148, 'Charged sphere', { size: 19, weight: 700, anchor: 'middle' });
  b += circ(cx, cy, 55, '#f1d9cc', C.rust, 3.5) + t(cx - 8, cy + 7, '+Q', { size: 20, weight: 700, anchor: 'end' }) + dot(cx, cy, C.ink, 3);
  b += line(cx, cy, cx + 55, cy, C.ink, 2.5) + t(cx + 30, cy - 8, 'R', { size: 17, weight: 700, anchor: 'middle' });
  b += dot(cx + 170, cy, C.mustard, 8) + dim(cx, cy + 80, cx + 170, cy + 80, 'r', { lx: cx + 85, ly: cy + 72, size: 17 });
  b += dash(cx + 170, cy + 8, cx + 170, cy + 80, C.muted, 2) + dash(cx, cy + 8, cx, cy + 80, C.muted, 2);
  b += ray(cx + 178, cy - 14, cx + 236, cy - 14, C.rust, 4) + t(cx + 178, cy - 28, 'E', { size: 18, weight: 700, anchor: 'start', fill: C.rust });
  b += t(195, 470, 'Outside: treat as a point charge', { size: 16, anchor: 'middle' }) + t(195, 492, 'at the centre. r is measured', { size: 16, anchor: 'middle' }) + t(195, 514, 'from the centre.', { size: 16, anchor: 'middle' });
  const ox = 440, oy = 470, m = P(ox, oy, 85, 230);
  b += panel(380, 110, 490, 440);
  b += rt(625, 148, 'E = Q/(4πε_{0}r^{2}) for r ≥ R', { size: 19, weight: 700, anchor: 'middle' });
  b += ax(ox, oy, 400, 300, 'distance r', 'E');
  b += fcurve((r) => 1 / (r * r), 1, 4.15, m, C.rust, 4.5, 200, 1.3);
  for (const [r, lab, xl] of [[1, 'E (surface)', 'R'], [2, 'E/4', '2R'], [3, 'E/9', '3R']]) {
    const [x, y] = m(r, 1 / (r * r));
    b += dash(x, oy, x, y, C.muted, 2) + (r > 1 ? dash(ox, y, x, y, C.muted, 2) : '') + dot(x, y, C.mustard, 8);
    b += t(x, oy + 28, xl, { size: 18, weight: 700, anchor: 'middle' });
    b += t(r === 1 ? x + 14 : ox - 12, r === 1 ? y - 12 : y + 6, lab, { size: 17, weight: 700, anchor: r === 1 ? 'start' : 'end' });
  }
  add('01-sphere-and-e-against-r',
    svg(900, 580, 'Field of a charged sphere', b),
    'Left: a charged sphere of radius R with charge plus Q. A point outside at distance r, measured from the centre of the sphere, has field E pointing away from the sphere. Right: graph of E against distance r starting at the surface value at r equals R and falling as 1 over r squared, marked at R, 2R and 3R with values E, E over 4 and E over 9.',
    'Outside a charged sphere the field is that of a point charge at its centre: E starts at its surface value at r = R and falls as 1/r², reaching E/4 at 2R.',
    '## Charged spheres');
}
