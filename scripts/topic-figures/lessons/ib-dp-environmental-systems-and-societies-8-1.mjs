// IB DP ESS 8.1 Human population: a population as an open system (inputs, outputs and the change formula are in guide and notes; no numbers).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-8-1';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 400));
  o.push(head(155, 142, 'Inputs', { size: 21, fill: C.tealDark }));
  o.push(head(745, 142, 'Outputs', { size: 21, fill: C.rust }));
  o.push(box(310, 190, 280, 200, [['Population', { weight: 700 }], ['the storage:', { size: 16 }], ['the number of people,', { size: 16 }], ['by age and sex', { size: 16 }]], { fill: F.cream, size: 26, lh: 28 }));
  o.push(box(40, 190, 190, 70, [['Births', { weight: 700 }]], { fill: F.teal, size: 21 }));
  o.push(box(40, 320, 190, 70, [['Immigration', { weight: 700 }]], { fill: F.teal, size: 21 }));
  o.push(box(670, 190, 190, 70, [['Deaths', { weight: 700 }]], { fill: F.rose, size: 21 }));
  o.push(box(670, 320, 190, 70, [['Emigration', { weight: 700 }]], { fill: F.rose, size: 21 }));
  o.push(arr(232, 225, 308, 270, { color: C.tealDark, marker: 'ahT', w: 4.5 }));
  o.push(arr(232, 355, 308, 320, { color: C.tealDark, marker: 'ahT', w: 4.5 }));
  o.push(arr(592, 270, 668, 225, { color: C.rust, marker: 'ahR', w: 4.5 }));
  o.push(arr(592, 320, 668, 355, { color: C.rust, marker: 'ahR', w: 4.5 }));
  o.push(t(450, 436, 'Natural change = births − deaths', { size: 17, anchor: 'middle' }));
  o.push(t(450, 462, 'Net migration = immigration − emigration', { size: 17, anchor: 'middle' }));
  o.push(t(450, 494, 'Population change = natural change + net migration', { size: 20, weight: 700, anchor: 'middle' }));
  return svg(900, 540, 'A population as an open system', o.join('\n'), 'What adds people to a population and what removes them');
}

export const figures = [
  { name: '01-population-system', after: '## A population as a system', svg: fig(),
    alt: 'A population box, the storage of people, has two inputs, births and immigration, and two outputs, deaths and emigration. Natural change equals births minus deaths, net migration equals immigration minus emigration, and population change equals natural change plus net migration.',
    caption: 'A population is an open system: births and immigration add people, deaths and emigration remove them.' },
];
