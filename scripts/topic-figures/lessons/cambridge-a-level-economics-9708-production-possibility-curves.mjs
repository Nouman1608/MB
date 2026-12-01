// Cambridge A Level Economics 9708, 1.5 Production possibility curves: positions and an outward shift.
import { C, svg, axes, poly, sample, dot, cap, t, panel, arr, line } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-production-possibility-curves';

function ppc() {
  const o = [];
  const x0 = 100, y0 = 500, w = 470, h = 360;
  o.push(axes(x0, y0, w, h, 'Good X', 'Good Y'));
  const ell = (a, b) => sample((th) => 0, 0, 1, 1) && Array.from({ length: 61 }, (_, i) => { const th = (i / 60) * (Math.PI / 2); return [x0 + a * Math.sin(th), y0 - b * Math.cos(th)]; });
  o.push(poly(ell(375, 312.5), C.tealDark, 4, '10 7'));
  o.push(poly(ell(300, 250), C.blue, 5));
  o.push(cap(x0 + 380, y0 - 28, 'PPC1', C.blue, 18, 'start'));
  o.push(cap(x0 + 150, y0 - 330, 'PPC2 (outward shift)', C.tealDark, 17, 'start'));
  // points A (on), B (inside), C (outside)
  const on = [x0 + 212, y0 - 177], inside = [x0 + 140, y0 - 110], out = [x0 + 270, y0 - 200];
  o.push(arr(inside[0] + 10, inside[1] - 14, on[0] - 14, on[1] + 16, 'olive'));
  [['A', on], ['B', inside], ['C', out]].forEach(([n, p]) => {
    o.push(dot(p[0], p[1], C.mustard, 14));
    o.push(t(p[0], p[1] + 7, n, { size: 18, weight: 700, anchor: 'middle' }));
  });
  // side panel
  o.push(panel(615, 140, 262, 340, '#fff', C.panelEdge));
  const L = [
    ['A, on the curve: full,', 700, C.ink], ['efficient use of resources;', 400, C.ink], ['a trade-off between goods.', 400, C.ink], ['', 400, C.ink],
    ['B, inside: unemployed or', 700, C.olive], ['inefficiently used resources;', 400, C.olive], ['more of both possible.', 400, C.olive], ['', 400, C.ink],
    ['C, outside: unattainable', 700, C.rust], ['with current resources', 400, C.rust], ['and technology.', 400, C.rust], ['', 400, C.ink],
    ['B to A is not a shift of', 700, C.tealDark], ['the PPC: capacity is unchanged.', 700, C.tealDark],
  ];
  L.forEach(([s, wt, fl], i) => s && o.push(t(631, 172 + i * 21.5, s, { size: 14.5, weight: wt, fill: fl })));
  o.push(t(450, 580, 'Concave to the origin: increasing opportunity cost. An outward shift needs more or better resources or technology.', { size: 14.5, anchor: 'middle', fill: C.muted }));
  return svg(900, 606, 'Positions relative to a production possibility curve', o.join('\n'));
}

export const figures = [
  { name: '01-ppc-positions', after: '## 1.5.4 The significance of a position', svg: ppc(),
    alt: 'Production possibility curve concave to the origin with three points. A point on the curve shows full and efficient use of resources. A point inside the curve shows unemployed or inefficiently used resources. A point outside is unattainable with current resources and technology, but becomes attainable after an outward shift of the curve shown dashed.',
    caption: 'On, inside and outside the PPC; moving from inside to the curve is not a shift.' },
];
