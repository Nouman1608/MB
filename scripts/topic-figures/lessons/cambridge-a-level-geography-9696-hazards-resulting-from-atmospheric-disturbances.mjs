// Figure for Cambridge A Level Geography 9696, 9.3 Atmospheric hazards: how a tropical cyclone develops, and the wind-speed stages.
import { C, svg, tx, card, arr, rect, line } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-hazards-resulting-from-atmospheric-disturbances';
const W = 900;

function cyclone() {
  const o = [];
  const bw = 250, bh = 98;
  const boxes = [
    [40, 110, 'Warm sea', 'Evaporation', '#dfe9f6', C.blue],
    [325, 110, 'Convergence', 'Moist air converges and rises', C.tealLight, C.tealDark],
    [610, 110, 'Condensation', 'Releases latent heat; core warms', '#f3d9c8', C.rust],
    [610, 266, 'Pressure falls', 'Surface pressure drops in the core', C.cream, C.olive],
    [325, 266, 'More inflow', 'More air drawn in', C.tealLight, C.tealDark],
  ];
  boxes.forEach(([x, y, a, b, f, e]) => o.push(card(x, y, bw, a, [[b, { size: 16 }]], { fill: f, edge: e, tfill: e, h: bh }).svg));
  o.push(arr(292, 159, 323, 159));
  o.push(arr(577, 159, 608, 159));
  o.push(arr(735, 210, 735, 264));
  o.push(arr(608, 315, 577, 315));
  // feedback arrow from More inflow back up to Convergence
  o.push(arr(450, 264, 450, 210, { color: C.rust, marker: 'ahR' }));
  o.push(tx(462, 243, 'Cycle repeats', { size: 15, fill: C.rust, weight: 700 }));
  const c = card(40, 266, 250, 'Coriolis effect', [['Spins the inflow into a spiral; the eye forms', { size: 16 }]], { fill: '#ffffff', edge: C.panelEdge, h: bh });
  o.push(c.svg);
  o.push(arr(292, 315, 323, 315, { dash: '6 6' }));
  o.push(tx(450, 392, 'Decays over land, over cool water or in strong wind shear.', { size: 16, anchor: 'middle', fill: C.muted }));
  // wind-speed stages (not to scale)
  o.push(tx(450, 436, 'Stages by sustained wind speed (km per hour; segments not to scale)', { size: 18, weight: 700, anchor: 'middle' }));
  const seg = [
    [40, 250, 'Tropical depression', 'Below 63', '#dfe9f6', C.blue],
    [290, 280, 'Tropical storm', '63-118', C.cream, C.olive],
    [570, 290, 'Hurricane, typhoon or cyclone', '119 and above', '#f3d9c8', C.rust],
  ];
  seg.forEach(([x, w, a, b, f, e]) => {
    o.push(rect(x, 450, w, 74, f, e, 2.5, 0));
    o.push(tx(x + w / 2, 482, a, { size: 16, weight: 700, anchor: 'middle', fill: e }));
    o.push(tx(x + w / 2, 510, b, { size: 16, anchor: 'middle' }));
  });
  o.push(tx(450, 556, 'Category 5 on the Saffir-Simpson scale is 252 km per hour and above.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(W, 580, 'How a tropical cyclone develops', o.join('\n'));
}

export const figures = [
  { name: '01-cyclone-heat-engine', after: '## Formation and development of tropical cyclones', svg: cyclone(),
    alt: 'Flow diagram of cyclone development: warm sea evaporation, moist air converges and rises, condensation releases latent heat and warms the core, surface pressure falls, more air is drawn in and the cycle repeats. The Coriolis effect spins the inflow into a spiral and the eye forms. A strip below shows stages by sustained wind: depression below 63 km per hour, tropical storm 63 to 118, hurricane, typhoon or cyclone 119 and above.',
    caption: 'A tropical cyclone as a heat engine, with the wind-speed stages: below 63, 63-118, and 119 km per hour and above.' },
];
