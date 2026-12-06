import { C, svg, panel, t, rt, ray, dim, dash, dot, ax, make, P, fcurve, chg, line } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-electric-force-between-point-charges');
export { slug, figures };
{
  let b = panel(30, 110, 450, 440);
  const row = (y, q1, q2, txt, verdict) => {
    let s = '';
    const x1 = 140, x2 = 370;
    s += chg(x1, y, q1, 20) + chg(x2, y, q2, 20);
    s += rt(x1, y - 34, 'Q_{1}', { size: 19, weight: 700, anchor: 'middle' }) + rt(x2, y - 34, 'Q_{2}', { size: 19, weight: 700, anchor: 'middle' });
    if (q1 * q2 > 0) { s += ray(x1 - 24, y, x1 - 90, y, C.rust, 4) + ray(x2 + 24, y, x2 + 90, y, C.rust, 4); }
    else { s += ray(x1 + 24, y, x1 + 90, y, C.rust, 4) + ray(x2 - 24, y, x2 - 90, y, C.rust, 4); }
    s += rt(255, y + 88, txt, { size: 17, weight: 700, anchor: 'middle' });
    s += t(255, y + 112, verdict, { size: 16, anchor: 'middle', fill: C.muted });
    return s;
  };
  b += t(255, 148, 'Equal and opposite forces F', { size: 19, weight: 700, anchor: 'middle' });
  b += row(220, 1, 1, 'Q_{1}Q_{2} &gt; 0: repulsive', 'forces point away from each other');
  b += row(400, 1, -1, 'Q_{1}Q_{2} &lt; 0: attractive', 'forces point towards each other');
  b += dim(140, 264, 370, 264, 'r', { lx: 255, ly: 256, size: 17 });
  b += dim(140, 444, 370, 444, 'r', { lx: 255, ly: 436, size: 17 });
  // graph
  const ox = 560, oy = 470, m = P(ox, oy, 80, 230);
  b += panel(500, 110, 370, 440);
  b += rt(685, 148, 'F = Q_{1}Q_{2}/(4πε_{0}r^{2})', { size: 19, weight: 700, anchor: 'middle' });
  b += ax(ox, oy, 290, 290, 'distance', 'F');
  b += fcurve((r) => 1 / (r * r), 0.9, 2.95, m, C.rust, 4.5, 200, 1.3);
  for (const [r, lab] of [[1, 'F'], [2, 'F/4'], [3, 'F/9']]) {
    const [x, y] = m(r, 1 / (r * r));
    b += dash(x, oy, x, y, C.muted, 2) + dash(ox, y, x, y, C.muted, 2) + dot(x, y, C.mustard, 8);
    b += t(x, oy + 28, r === 1 ? 'r' : r + 'r', { size: 18, weight: 700, anchor: 'middle' });
    b += t(ox - 12, y + 6, lab, { size: 17, weight: 700, anchor: 'end' });
  }
  add('01-coulomb-forces-and-inverse-square',
    svg(900, 580, "Coulomb's law: direction and distance", b),
    'Left: two point charges a distance r apart. When both charges have the same sign, so Q1 times Q2 is positive, the equal and opposite forces point away from each other (repulsion). When the signs are opposite, so Q1 times Q2 is negative, the forces point towards each other (attraction). Right: graph of force F against distance falling as 1 over r squared, marked at r, 2r and 3r with forces F, F over 4 and F over 9.',
    "Coulomb's law: like charges repel and unlike charges attract with equal and opposite forces, and the force falls as 1/r² (F/4 at 2r, F/9 at 3r).",
    "## Coulomb's law");
}
