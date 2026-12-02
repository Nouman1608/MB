// IB DP ESS 2.1 Individuals, populations, communities and ecosystems: J- and S-shaped growth curves (shapes only, no data).
import { C, svg, panel, t } from '../style.mjs';
import { axes, dash } from '../shapes.mjs';
import { curve, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-2-1';

function fig() {
  const o = [];
  const y0 = 490;
  // J-curve
  o.push(panel(20, 110, 430, 520));
  o.push(head(235, 142, 'J-curve', { size: 22, fill: C.rust }));
  let x0 = 70;
  o.push(axes(x0, y0, 350, 310, 'Time', 'Population size'));
  let d = '';
  for (let x = 0; x <= 235; x += 5) { const h = 8 * Math.exp(x / 70); d += `${x === 0 ? 'M' : 'L'}${x0 + x},${(y0 - h).toFixed(1)} `; }
  d += `L${x0 + 252},${y0 - 30}`;
  o.push(curve(d, { color: C.rust }));
  o.push(t(x0 + 150, y0 - 230, 'exponential growth', { size: 16, fill: C.rust, anchor: 'end' }));
  o.push(t(x0 + 300, y0 - 110, 'crash', { size: 16, fill: C.rust, weight: 700, anchor: 'start' }));
  o.push(t(235, 582, 'Unchecked exponential growth,', { size: 17, anchor: 'middle' }));
  o.push(t(235, 606, 'then a crash.', { size: 17, anchor: 'middle' }));
  // S-curve
  o.push(panel(470, 110, 410, 520));
  o.push(head(675, 142, 'S-curve', { size: 22, fill: C.blue }));
  x0 = 520;
  o.push(axes(x0, y0, 330, 310, '', 'Population size'));
  const K = 250;
  o.push(dash(x0, y0 - K, x0 + 320, y0 - K, C.ink, 2));
  o.push(t(x0 + 8, y0 - K - 8, 'K (carrying capacity)', { size: 16, weight: 700 }));
  d = '';
  for (let x = 0; x <= 315; x += 5) { const h = K / (1 + Math.exp(-(x - 140) / 36)); d += `${x === 0 ? 'M' : 'L'}${x0 + x},${(y0 - h).toFixed(1)} `; }
  o.push(curve(d, { color: C.blue }));
  [55, 135, 215].forEach((x) => o.push(dash(x0 + x, y0 + 26, x0 + x, y0 - 14, C.muted, 2)));
  o.push(t(x0 + 28, y0 + 22, 'lag', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(t(x0 + 95, y0 + 22, 'exponential', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(t(x0 + 175, y0 + 22, 'transitional', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(t(x0 + 268, y0 + 22, 'plateau at K', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(t(x0 + 326, y0 + 46, 'Time', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(675, 582, 'Density-dependent factors act as negative', { size: 17, anchor: 'middle' }));
  o.push(t(675, 606, 'feedback and hold numbers near K.', { size: 17, anchor: 'middle' }));
  return svg(900, 650, 'Population growth curves', o.join('\n'), 'Two shapes of population growth');
}

export const figures = [
  { name: '01-j-and-s-curves', after: '## Population regulation', svg: fig(),
    alt: 'Two graphs of population size against time. The J-curve rises faster and faster, then crashes. The S-curve starts with a lag, rises exponentially, slows in a transitional phase and levels off at a plateau along a dashed line marked K, the carrying capacity.',
    caption: 'Unchecked growth gives a J-curve and a crash; density-dependent regulation gives an S-curve that levels off at K.' },
];
