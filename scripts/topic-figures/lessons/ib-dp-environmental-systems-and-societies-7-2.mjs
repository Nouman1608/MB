// IB DP ESS 7.2 Energy: primary to secondary energy, with waste heat and the CHP idea (no numbers because guide and notes differ).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, mpath, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-7-2';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 400));
  o.push(box(40, 150, 220, 110, [['Primary energy', { weight: 700 }], ['found in nature:', { size: 15 }], ['coal, oil, gas,', { size: 15 }], ['sunlight, wind', { size: 15 }]], { fill: F.cream, size: 20, lh: 24 }));
  o.push(box(350, 150, 200, 110, [['Conversion', { weight: 700 }], ['e.g. a thermal', { size: 15 }], ['power station', { size: 15 }]], { fill: F.blue, size: 20, lh: 25 }));
  o.push(box(640, 150, 220, 110, [['Secondary energy', { weight: 700 }], ['a carrier made from', { size: 15 }], ['primary energy: electricity,', { size: 15 }], ['refined fuels, hydrogen', { size: 15 }]], { fill: F.green, size: 20, lh: 24 }));
  o.push(arr(262, 205, 348, 205));
  o.push(arr(552, 205, 638, 205));
  o.push(arr(450, 264, 450, 340, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(box(310, 345, 280, 70, [['Waste heat', { weight: 700 }], ['every conversion loses some', { size: 15 }]], { fill: F.rose, size: 20, lh: 25 }));
  o.push(mpath('M592,380 L760,380 L760,440', { color: C.tealDark, marker: 'ahT', dash: '9 7' }));
  o.push(box(640, 445, 220, 50, [['Combined heat and power:', { size: 15, weight: 700 }], ['uses the waste heat', { size: 15 }]], { fill: F.teal, size: 15, lh: 20 }));
  o.push(panel(20, 530, 860, 80));
  o.push(t(450, 578, 'Efficiency (%) = useful output ÷ input × 100', { size: 22, weight: 700, anchor: 'middle' }));
  return svg(900, 640, 'From primary to secondary energy', o.join('\n'), 'Every conversion loses energy as heat');
}

export const figures = [
  { name: '01-energy-conversion', after: '## Primary and secondary energy', svg: fig(),
    alt: 'Primary energy, found in nature, passes through a conversion such as a thermal power station to become secondary energy, a carrier such as electricity, refined fuels or hydrogen. Every conversion loses some energy as waste heat. Combined heat and power uses the waste heat. Efficiency equals useful output divided by input times 100.',
    caption: 'Conversion turns primary energy into a secondary carrier and loses some as waste heat, which combined heat and power can use.' },
];
