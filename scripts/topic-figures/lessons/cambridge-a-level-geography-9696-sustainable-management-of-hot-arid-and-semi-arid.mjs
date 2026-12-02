// Figure for Cambridge A Level Geography 9696, 10.4 Sustainable management of hot arid and semi-arid environments: the three Thar solutions weighed.
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-sustainable-management-of-hot-arid-and-semi-arid';
const W = 900;

function solutions() {
  const o = [];
  const cols = [
    ['Indira Gandhi Canal', ['More farming, drinking water, settlement'], ['Waterlogging and salinity', 'Seepage', 'Dependence on outside water'], C.blue],
    ['Johads, Alwar district', ['Cheap', 'Recharges groundwater', 'Community-run'], ['Labour needed', 'Depends on the monsoon', 'May encourage more pumping'], C.tealDark],
    ['Dune stabilisation (CAZRI)', ['Protects farmland, roads and canals'], ['Invasive Prosopis juliflora', 'Needs community support'], C.olive],
  ];
  o.push(tx(450, 112, 'Thar Desert, Rajasthan: three solutions', { size: 20, weight: 700, anchor: 'middle', fill: C.muted }));
  cols.forEach(([name, good, bad, edge], i) => {
    const x = 30 + i * 285, w = 270, y0 = 130;
    o.push(rect(x, y0, w, 330, '#ffffff', edge, 2.5, 12));
    o.push(rect(x, y0, w, 56, edge, edge, 2.5, 12));
    const nl = wrap(name, w - 24, 19);
    o.push(lines(x + w / 2, y0 + (nl.length === 1 ? 35 : 26), nl, { size: 19, weight: 700, fill: '#ffffff', anchor: 'middle' }, 22));
    let y = y0 + 90;
    o.push(tx(x + 16, y, 'Strengths', { size: 17, weight: 700, fill: C.tealDark }));
    y += 26;
    good.forEach((s) => { const ls = wrap(s, w - 52, 16); o.push(`<circle cx="${x + 22}" cy="${y - 5}" r="4" fill="${C.tealDark}"/>`); o.push(lines(x + 36, y, ls, { size: 16 }, 20)); y += ls.length * 20 + 8; });
    y += 22;
    o.push(tx(x + 16, y, 'Limitations', { size: 17, weight: 700, fill: C.rust }));
    y += 26;
    bad.forEach((s) => { const ls = wrap(s, w - 52, 16); o.push(`<circle cx="${x + 22}" cy="${y - 5}" r="4" fill="${C.rust}"/>`); o.push(lines(x + 36, y, ls, { size: 16 }, 20)); y += ls.length * 20 + 8; });
  });
  return svg(W, 490, 'Weighing the solutions', o.join('\n'));
}

export const figures = [
  { name: '01-thar-solutions', after: '## Comparing approaches', svg: solutions(),
    alt: 'Three columns for the Thar Desert, Rajasthan. Indira Gandhi Canal: strengths are more farming, drinking water and settlement; limitations are waterlogging and salinity, seepage and dependence on outside water. Johads in Alwar district: cheap, recharge groundwater and community-run; labour needed, depend on the monsoon and may encourage more pumping. Dune stabilisation by CAZRI: protects farmland, roads and canals; invasive Prosopis juliflora and the need for community support.',
    caption: 'Strengths and limitations of three solutions in the Thar Desert, Rajasthan.' },
];
