// IB DP ESS 2.2 Energy and biomass in ecosystems: the energy budget of a consumer (guide and notes give the same two equations).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-2-2';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 400));
  o.push(box(310, 130, 280, 60, [['Food ingested', { weight: 700 }]], { fill: F.cream, size: 21 }));
  o.push(box(50, 250, 250, 70, [['Egested', { weight: 700 }], 'passes out as faeces'], { fill: F.rose, size: 18, lh: 25 }));
  o.push(box(590, 250, 270, 70, [['Assimilated', { weight: 700 }], 'absorbed into the body'], { fill: F.teal, size: 18, lh: 25 }));
  o.push(arr(400, 194, 250, 246));
  o.push(arr(500, 194, 650, 246));
  const subs = [
    { x: 290, name: 'Respiration', l: ['energy released,', 'much of it as heat'] },
    { x: 485, name: 'New biomass', l: ['growth and', 'reproduction'] },
    { x: 680, name: 'Excretion', l: ['waste products'] },
  ];
  subs.forEach((s) => {
    o.push(box(s.x, 400, 180, 80, [[s.name, { weight: 700 }], ...s.l.map((x) => [x, { size: 15 }])], { fill: F.green, size: 18, lh: 22 }));
    o.push(arr(725, 324, s.x + 90, 396));
  });
  o.push(t(175, 350, 'Herbivores egest a lot:', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(175, 372, 'cellulose is hard to digest.', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(panel(20, 530, 860, 110));
  o.push(t(450, 568, 'Ingested = egested + assimilated', { size: 21, weight: 700, anchor: 'middle' }));
  o.push(t(450, 604, 'Assimilated = respiration + new biomass + excretion', { size: 21, weight: 700, anchor: 'middle' }));
  o.push(t(450, 628, 'Endotherms respire a lot, to keep warm.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 670, 'Energy budget of a consumer', o.join('\n'), 'Where the energy in one consumer’s food goes');
}

export const figures = [
  { name: '01-consumer-energy-budget', after: '## The energy budget of a consumer', svg: fig(),
    alt: 'Food ingested splits into egested material, which passes out as faeces, and assimilated energy. The assimilated energy splits into respiration, new biomass for growth and reproduction, and excretion. Two equations below state ingested equals egested plus assimilated, and assimilated equals respiration plus new biomass plus excretion.',
    caption: 'A consumer egests part of its food, and the rest is assimilated and used for respiration, new biomass and excretion.' },
];
