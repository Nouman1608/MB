// Figure for Cambridge A Level Geography 9696, 12.1 Sustainable energy supplies: the energy ladder and the energy trilemma.
import { C, svg, tx, rect, line, card, arr } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-sustainable-energy-supplies';
const W = 900;

function models() {
  const o = [];
  o.push(tx(230, 118, 'Energy ladder', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const steps = ['Dung and crop waste', 'Fuelwood, charcoal', 'Kerosene, LPG', 'Electricity'];
  const fills = ['#f3d9c8', C.cream, '#dfe9f6', C.tealLight];
  const edges = [C.rust, C.olive, C.blue, C.tealDark];
  steps.forEach((s, i) => {
    const x = 40 + i * 100, h = 90 + i * 55, y = 450 - h;
    o.push(rect(x, y, 100, h, fills[i], edges[i], 2.5, 0));
  });
  // labels above each step (inside the step, top)
  steps.forEach((s, i) => {
    const x = 40 + i * 100, h = 90 + i * 55, y = 450 - h;
    const words = s.split(' ');
    const ls = i === 0 ? ['Dung and', 'crop waste'] : i === 1 ? ['Fuelwood,', 'charcoal'] : i === 2 ? ['Kerosene,', 'LPG'] : ['Electricity'];
    ls.forEach((l, j) => o.push(tx(x + 50, y + 28 + j * 20, l, { size: 15, weight: 700, anchor: 'middle' })));
  });
  o.push(arr(60, 478, 400, 478, { color: C.ink }));
  o.push(tx(230, 508, 'Household income rises', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(tx(230, 540, 'Fuel stacking: many households use several rungs at once.', { size: 14, anchor: 'middle', fill: C.muted }));
  // trilemma
  o.push(tx(670, 118, 'Energy trilemma', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const P = [[670, 190], [550, 400], [790, 400]];
  o.push(`<polygon points="${P.map((p) => p.join(',')).join(' ')}" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  const nodes = [['Security', '(reliable supply)', C.blue], ['Equity', '(affordable access)', C.olive], ['Environmental', 'sustainability', C.tealDark]];
  nodes.forEach(([a, b, col], i) => {
    const [x, y] = P[i];
    o.push(`<circle cx="${x}" cy="${y}" r="16" fill="${col}" stroke="${C.ink}" stroke-width="2.5"/>`);
  });
  o.push(tx(670, 164, 'Security', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(tx(670, 144, '(reliable supply)', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(tx(550, 440, 'Equity', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(tx(550, 460, '(affordable access)', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(tx(790, 440, 'Environmental', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(tx(790, 460, 'sustainability', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(tx(670, 318, 'Gains in one', { size: 16, anchor: 'middle', weight: 700 }));
  o.push(tx(670, 340, 'often cost another', { size: 16, anchor: 'middle', weight: 700 }));
  return svg(W, 570, 'Two models of energy use', o.join('\n'));
}

export const figures = [
  { name: '01-ladder-trilemma', after: '### Two useful models', svg: models(),
    alt: 'Left, the energy ladder as four rising steps: dung and crop waste, fuelwood and charcoal, kerosene and LPG, then electricity, as household income rises. Many households use several fuels at once, known as fuel stacking. Right, the energy trilemma as a triangle with security, equity and environmental sustainability at its corners: gains in one often cost another.',
    caption: 'The energy ladder and the energy trilemma.' },
];
