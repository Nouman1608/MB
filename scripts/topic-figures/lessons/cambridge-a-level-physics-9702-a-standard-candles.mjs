import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, rect, circ } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-standard-candles');
export { slug, figures };
{
  let b = panel(30, 110, 840, 430);
  const sx = 110, cy = 300;
  // cone half-angle: area side s(d) = k*d. squares of side 40, 80, 120 at distances 130, 260, 390 from the source.
  const k = 40 / 130, ds = [130, 260, 390], labs = ['d', '2d', '3d'], fl = ['F', 'F/4', 'F/9'], ar = ['area A', '4A', '9A'];
  b += poly([[sx, cy], [sx + ds[2], cy - 60], [sx + ds[2], cy + 60], [sx, cy]], C.muted, 2).replace('fill="none"', 'fill="#f2e7b8" fill-opacity="0.5"');
  for (let i = 0; i < 3; i++) {
    const x = sx + ds[i], h = (k * ds[i]) / 2 * 1.0 * 1.5; // half height
    const hh = 20 * (i + 1);
    b += line(x, cy - hh, x, cy + hh, C.ink, 5);
    b += t(x, cy + 90 + 0, '', {});
    b += t(x, 410, labs[i], { size: 19, weight: 700, anchor: 'middle' });
    b += t(x, 440, ar[i], { size: 17, anchor: 'middle', fill: C.muted });
    b += t(x, 468, fl[i], { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
    b += dash(x, cy + hh + 6, x, 396, C.panelEdge, 1.8);
  }
  b += dot(sx, cy, C.mustard, 14) + t(sx, cy - 28, 'L', { size: 20, weight: 700, anchor: 'middle' });
  b += t(sx, 410, 'source', { size: 17, anchor: 'middle' });
  b += rt(640, 170, 'F = L/(4πd^{2})', { size: 24, weight: 700, anchor: 'start' });
  b += t(640, 205, 'F = radiant flux intensity', { size: 16, fill: C.muted }) + t(640, 226, '(power per unit area, W m⁻²)', { size: 16, fill: C.muted });
  b += t(640, 266, 'L = luminosity (total power, W)', { size: 16, fill: C.muted });
  b += t(640, 316, 'Doubling d: F ÷ 4', { size: 17, weight: 700 }) + t(640, 342, 'Trebling d: F ÷ 9', { size: 17, weight: 700 });
  b += t(450, 508, 'All the power L passes through a sphere of area 4πd², so the same power spreads over 4× the area at 2d.', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-inverse-square-spreading',
    svg(900, 570, 'The inverse square law for radiant flux', b),
    'A source of luminosity L at the left. Its radiation spreads out in a cone and passes through screens at distances d, 2d and 3d. The screens have areas A, 4A and 9A, so the radiant flux intensity falls from F to F over 4 and F over 9. The equation is F equals L over 4 pi d squared.',
    'The same power L spreads over an area proportional to d², so doubling the distance divides the radiant flux intensity F by 4 and trebling it divides F by 9.',
    '## Where F = L/(4πd²) comes from');
}
