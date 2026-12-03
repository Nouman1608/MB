// IB DP ESS 2.3 Biogeochemical cycles: the nitrogen conversions (guide and notes agree on the processes).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, mpath, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-2-3';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 510));
  o.push(box(330, 130, 240, 70, [['N₂', { weight: 700, size: 24 }], 'nitrogen gas'], { fill: F.blue, size: 17, lh: 24 }));
  o.push(box(50, 330, 200, 70, [['NH₄⁺', { weight: 700, size: 24 }], 'ammonium'], { fill: F.teal, size: 17, lh: 24 }));
  o.push(box(350, 330, 200, 70, [['NO₂⁻', { weight: 700, size: 24 }], 'nitrite'], { fill: F.teal, size: 17, lh: 24 }));
  o.push(box(650, 330, 200, 70, [['NO₃⁻', { weight: 700, size: 24 }], 'nitrate'], { fill: F.teal, size: 17, lh: 24 }));
  o.push(arr(340, 205, 170, 326, { color: C.tealDark, marker: 'ahT' }));
  o.push(arr(254, 365, 346, 365));
  o.push(arr(554, 365, 646, 365));
  o.push(arr(740, 326, 570, 198, { color: C.rust, marker: 'ahR' }));
  // labels
  o.push(t(40, 156, 'Fixation', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(40, 180, 'Rhizobium in legumes,', { size: 15 }));
  o.push(t(40, 200, 'free-living bacteria,', { size: 15 }));
  o.push(t(40, 220, 'lightning, Haber process', { size: 15 }));
  o.push(t(860, 156, 'Denitrification', { size: 19, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(860, 180, 'waterlogged, anaerobic soil;', { size: 15, anchor: 'end' }));
  o.push(t(860, 200, 'some N₂O is formed', { size: 15, anchor: 'end' }));
  o.push(`<path d="M150,420 L150,432 L750,432 L750,420" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(450, 460, 'Nitrification: needs oxygen', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(arr(820, 404, 820, 500));
  o.push(box(640, 505, 220, 95, [['Leaching', { weight: 700 }], ['nitrate washed out of bare,', { size: 15 }], ['recently fertilised soil', { size: 15 }], ['after heavy rain', { size: 15 }]], { fill: F.cream, size: 18, lh: 22 }));
  o.push(box(50, 505, 480, 60, [['N₂O is a greenhouse gas and', { size: 17 }], ['contributes to ozone loss.', { size: 17 }]], { fill: '#ffffff', size: 17, lh: 24 }));
  return svg(900, 650, 'Nitrogen conversions', o.join('\n'), 'The main steps of the nitrogen cycle');
}

export const figures = [
  { name: '01-nitrogen-conversions', after: '## The nitrogen cycle in practice', svg: fig(),
    alt: 'Nitrogen gas N2 is fixed into ammonium NH4+ by Rhizobium in legumes, free-living bacteria, lightning and the Haber process. Ammonium is converted to nitrite NO2- and then to nitrate NO3- by nitrification, which needs oxygen. Nitrate returns to nitrogen gas by denitrification in waterlogged, anaerobic soil, forming some N2O. Nitrate can also be lost by leaching from bare, recently fertilised soil after heavy rain.',
    caption: 'Fixation, nitrification and denitrification move nitrogen between the air, the soil and living things, and leaching removes nitrate.' },
];
