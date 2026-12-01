// IB DP ESS 8.2 Urban systems: urban metabolism (inputs, transformation and outputs as in guide and notes; no numbers).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-8-2';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 400));
  o.push(head(130, 142, 'Inputs', { size: 21, fill: C.tealDark }));
  o.push(head(770, 142, 'Outputs', { size: 21, fill: C.rust }));
  o.push(box(310, 175, 280, 250, [['The city', { weight: 700 }], ['takes in resources,', { size: 17 }], ['transforms them', { size: 17 }], ['and releases wastes', { size: 17 }]], { fill: F.cream, size: 26, lh: 32 }));
  ['Water', 'Food', 'Energy', 'Materials'].forEach((s, i) => {
    const y = 170 + i * 62;
    o.push(box(40, y, 180, 50, [[s, { weight: 700 }]], { fill: F.teal, size: 20 }));
    o.push(arr(222, y + 25, 308, y + 25, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  });
  const outs = [['Wastewater'], ['Waste heat'], ['Leaks'], ['Other wastes']];
  outs.forEach((s, i) => {
    const y = 170 + i * 62;
    o.push(box(680, y, 180, 50, [[s[0], { weight: 700 }]], { fill: F.rose, size: 20 }));
    o.push(arr(592, y + 25, 678, y + 25, { color: C.rust, marker: 'ahR', w: 3.5 }));
  });
  o.push(t(450, 462, 'Quantify each flow to find the losses.', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(450, 488, 'Leaks, wastewater and waste heat can be reduced or reused by planning.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 540, 'Urban metabolism', o.join('\n'), 'A city treated like an organism');
}

export const figures = [
  { name: '01-urban-metabolism', after: '## Urban metabolism: putting numbers on the system', svg: fig(),
    alt: 'A city box takes in water, food, energy and materials, transforms them and releases wastes: wastewater, waste heat, leaks and other wastes. Quantifying each flow shows where losses happen, and leaks, wastewater and waste heat can be reduced or reused by planning.',
    caption: 'Urban metabolism treats a city as a system that takes in resources and releases wastes, so each flow can be measured.' },
];
