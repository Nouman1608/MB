// IB DP ESS 5.2 Food production: the food system as a chain of stages, plus the nitrogen use efficiency formulas (symbols only; guide and notes use different numbers).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, mpath, F, head } from '../ibdp-ess-helpers.mjs';
import { numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-5-2';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 330));
  o.push(head(450, 140, 'The food system: every stage from farm to plate and beyond'));
  const names = ['Inputs', 'Production', 'Processing', 'Packaging', 'Transport', 'Retail', 'Consumption', 'Waste'];
  const xs = [40, 255, 470, 685];
  const fills = [F.teal, F.green, F.green, F.cream, F.cream, F.cream, F.rose, F.rose];
  names.forEach((n, i) => {
    const x = xs[i % 4], y = i < 4 ? 170 : 300;
    o.push(box(x, y, 175, 70, [[n, { weight: 700 }]], { fill: fills[i], size: 20 }));
    o.push(numBadge(x + 18, y + 2, i + 1));
  });
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) o.push(arr(xs[c] + 177, 205 + r * 130, xs[c + 1] - 3, 205 + r * 130));
  o.push(mpath('M772,242 L772,271 L127,271 L127,298'));
  o.push(t(450, 418, 'Reducing waste downstream reduces the land, water and fertiliser needed upstream.', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(panel(20, 460, 860, 170));
  o.push(head(450, 492, 'Nitrogen use efficiency'));
  o.push(t(450, 534, 'NUE (%) = N in harvest ÷ N applied × 100', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(450, 570, 'Surplus = N applied − N in harvest', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(450, 606, 'Surplus nitrogen is lost as nitrate, nitrous oxide and ammonia.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 660, 'The food system', o.join('\n'), 'Impacts occur at every stage, not only on the farm');
}

export const figures = [
  { name: '01-food-system', after: '## The food system', svg: fig(),
    alt: 'Eight numbered stages of the food system in order: inputs, production, processing, packaging, transport, retail, consumption and waste. A note says that reducing waste downstream reduces the land, water and fertiliser needed upstream. A lower panel gives two formulas: nitrogen use efficiency equals nitrogen in the harvest divided by nitrogen applied times 100, and surplus equals nitrogen applied minus nitrogen in the harvest.',
    caption: 'The food system runs from inputs to waste, and nitrogen use efficiency measures how much applied nitrogen reaches the harvest.' },
];
