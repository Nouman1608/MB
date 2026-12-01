// IB DP ESS 4.3 Aquatic food production: the surplus-yield curve and MSY (symbols only; guide and notes use different example numbers).
import { C, svg, panel, t } from '../style.mjs';
import { axes, dash, dot } from '../shapes.mjs';
import { curve, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-4-3';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 550));
  const x0 = 110, y0 = 500, W = 640, H = 280;
  o.push(axes(x0, y0, 710, 340, '', 'Surplus yield'));
  const px = (f) => x0 + f * W, py = (f) => y0 - 4 * H * f * (1 - f);
  let d = '';
  for (let f = 0; f <= 1.0001; f += 0.02) d += `${f === 0 ? 'M' : 'L'}${px(f).toFixed(1)},${py(f).toFixed(1)} `;
  o.push(curve(d, { color: C.blue }));
  // MSY
  o.push(dash(x0, py(0.5), px(0.5), py(0.5), C.rust, 2.5));
  o.push(dash(px(0.5), py(0.5), px(0.5), y0, C.rust, 2.5));
  o.push(dot(px(0.5), py(0.5), C.mustard, 10));
  o.push(t(px(0.5) + 18, py(0.5) - 14, 'MSY = r × K ÷ 4', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(px(0.5), y0 + 26, 'K ÷ 2', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(px(1), y0 + 26, 'K', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(px(0.5), y0 + 58, 'Stock size, N', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(px(0), y0 + 26, '0', { size: 17, weight: 700, anchor: 'middle' }));
  // same yield at two stock sizes
  const f1 = 0.2, f2 = 0.8;
  o.push(dash(px(f1), py(f1), px(f2), py(f2), C.tealDark, 2.5));
  o.push(dot(px(f1), py(f1), '#ffffff', 8)); o.push(dot(px(f2), py(f2), '#ffffff', 8));
  o.push(t(px(f1) - 14, py(f1) - 12, 'small stock', { size: 15, anchor: 'end', fill: C.tealDark }));
  o.push(t(px(f2) + 14, py(f2) - 12, 'large stock', { size: 15, anchor: 'start', fill: C.tealDark }));
  o.push(t(450, 590, 'Surplus yield = r × N × (1 − N ÷ K)', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(450, 614, 'The same surplus can come from a small or a large stock; the large stock is safer.', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 634, 'A catch above the surplus makes the stock shrink.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 690, 'Surplus yield and MSY', o.join('\n'), 'How much of a fish stock can be taken each year');
}

export const figures = [
  { name: '01-surplus-yield', after: '## The surplus-yield idea behind MSY', svg: fig(),
    alt: 'A graph of surplus yield against stock size N. The curve rises from zero, peaks at half the carrying capacity, where the maximum sustainable yield equals r times K divided by 4, then falls to zero at K. A dashed line shows the same surplus at a small stock and a large stock, and notes that the larger stock is safer.',
    caption: 'Surplus yield peaks at half of K, and the same surplus can come from a small or a large stock.' },
];
