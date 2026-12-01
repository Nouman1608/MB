// IB DP ESS 3.2 Threats to biodiversity: indirect and direct drivers (IPBES 2019 ranking, as in guide and notes).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';
import { numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-3-2';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 110));
  o.push(head(450, 140, 'Indirect drivers: the causes behind the causes'));
  o.push(t(450, 176, 'population, consumption, trade, technology, governance, value systems', { size: 17, anchor: 'middle' }));
  o.push(arr(450, 224, 450, 262));
  o.push(t(470, 248, 'make the direct drivers happen', { size: 15, fill: C.muted }));
  o.push(panel(20, 270, 520, 330));
  o.push(head(280, 302, 'Direct drivers, largest to smallest', { size: 18 }));
  o.push(t(280, 324, '(IPBES 2019, global ranking)', { size: 15, fill: C.muted, anchor: 'middle' }));
  ['Changes in land and sea use', 'Direct exploitation of organisms', 'Climate change', 'Pollution', 'Invasive alien species'].forEach((s, i) => {
    const y = 340 + i * 52;
    o.push(box(80, y, 440, 44, [s], { fill: i === 0 ? F.rose : F.cream, size: 18 }));
    o.push(numBadge(52, y + 22, i + 1));
  });
  o.push(panel(560, 270, 320, 330));
  o.push(head(720, 302, 'Remember'));
  o.push(box(580, 320, 280, 78, [['On land', { weight: 700 }], 'land-use change leads'], { fill: F.green, size: 17, lh: 24 }));
  o.push(box(580, 408, 280, 78, [['In the oceans', { weight: 700 }], 'direct exploitation leads'], { fill: F.blue, size: 17, lh: 24 }));
  o.push(box(580, 496, 280, 94, [['Leakage', { weight: 700 }], 'protecting one area while', 'demand stays the same', 'shifts the damage elsewhere'].map((x, i) => (i ? [x, { size: 14 }] : x)), { fill: F.cream, size: 17, lh: 19 }));
  return svg(900, 630, 'Drivers of biodiversity loss', o.join('\n'), 'Two layers of cause');
}

export const figures = [
  { name: '01-drivers', after: '## Direct and indirect drivers', svg: fig(),
    alt: 'Indirect drivers (population, consumption, trade, technology, governance, value systems) make the direct drivers happen. The five direct drivers, ranked by IPBES in 2019 from largest to smallest: changes in land and sea use, direct exploitation of organisms, climate change, pollution, invasive alien species. Side boxes note that land-use change leads on land, direct exploitation leads in the oceans, and leakage shifts damage elsewhere when demand stays the same.',
    caption: 'Indirect drivers cause the five direct drivers, which IPBES ranked in 2019.' },
];
