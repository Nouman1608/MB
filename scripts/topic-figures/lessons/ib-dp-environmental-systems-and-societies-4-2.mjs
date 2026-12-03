// IB DP ESS 4.2 Water resources: withdrawal versus consumption (definitions and the cooling/irrigation contrast are in guide and notes).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, mpath, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-4-2';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 300));
  o.push(box(30, 160, 200, 110, [['Source', { weight: 700 }], ['river, lake', { size: 16 }], ['or aquifer', { size: 16 }]], { fill: F.blue, size: 20, lh: 24 }));
  o.push(box(330, 160, 200, 110, [['Water use', { weight: 700 }]], { fill: F.cream, size: 20 }));
  o.push(box(630, 160, 230, 110, [['Consumption', { weight: 700 }], ['the part not returned:', { size: 15 }], ['evaporated, transpired,', { size: 15 }], ['built into products', { size: 15 }]], { fill: F.rose, size: 20, lh: 23 }));
  o.push(arr(232, 215, 328, 215));
  o.push(t(280, 196, 'Withdrawal', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(arr(532, 215, 628, 215));
  o.push(mpath('M430,272 L430,330 L130,330 L130,274', { color: C.tealDark, marker: 'ahT' }));
  o.push(t(280, 356, 'returned to the source', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 392, 'Withdrawal: water taken from a source, whether or not it is returned.', { size: 15, fill: C.muted, anchor: 'middle' }));
  o.push(panel(20, 430, 860, 190));
  o.push(head(450, 462, 'Two contrasting uses'));
  o.push(box(50, 482, 390, 112, [['Cooling water', { weight: 700 }], 'high withdrawal,', 'low consumption'], { fill: F.teal, size: 19, lh: 26 }));
  o.push(box(460, 482, 390, 112, [['Irrigation', { weight: 700 }], 'high withdrawal,', 'high consumption'], { fill: F.green, size: 19, lh: 26 }));
  return svg(900, 650, 'Withdrawal and consumption', o.join('\n'), 'Not all of the water withdrawn is consumed');
}

export const figures = [
  { name: '01-withdrawal-consumption', after: '## Withdrawal and consumption', svg: fig(),
    alt: 'Water is withdrawn from a source (river, lake or aquifer) for a water use. Part is returned to the source, and the part not returned, through evaporation, transpiration or being built into products, is consumption. Cooling water has high withdrawal and low consumption; irrigation has high withdrawal and high consumption.',
    caption: 'Withdrawal is water taken from a source; consumption is the part that is not returned.' },
];
