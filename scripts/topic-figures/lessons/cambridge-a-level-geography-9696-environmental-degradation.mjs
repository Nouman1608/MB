// Figure for Cambridge A Level Geography 9696, 12.3 Environmental degradation: the rural and urban degradation chains.
import { C, svg, tx, card, arr } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-environmental-degradation';
const W = 900;

function chains() {
  const o = [];
  const gap = 34;
  const col = (x, w, head, items, fill, edge, h) => {
    o.push(tx(x + w / 2, 118, head, { size: 21, weight: 700, anchor: 'middle', fill: edge }));
    const ys = [];
    let y = 140;
    items.forEach((it, i) => {
      const c = card(x, y, w, '', [[it, { size: 17 }]], { fill, edge, h: h[i] });
      o.push(c.svg);
      ys.push([y, y + h[i]]);
      y += h[i] + gap;
    });
    for (let i = 0; i < ys.length - 1; i++) o.push(arr(x + w / 2, ys[i][1] + 2, x + w / 2, ys[i + 1][0] - 2, { color: edge, marker: edge === C.rust ? 'ahR' : 'ahT' }));
    return ys;
  };
  const rural = col(30, 380, 'Rural degradation', [
    'Overpopulation',
    'Shorter fallows; farming of steep or dry land; fuelwood cutting',
    'Loss of cover and nutrients',
    'Erosion, lower yields',
    'More clearance',
  ], '#f3d9c8', C.rust, [48, 76, 48, 48, 48]);
  // loop: last box back to the second box
  const [, b2] = [null, rural[1]];
  const b5 = rural[4];
  const yb5 = (b5[0] + b5[1]) / 2, yb2 = (b2[0] + b2[1]) / 2;
  o.push(`<path d="M410,${yb5} L432,${yb5} L432,${yb2} L412,${yb2}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahR)"/>`);
  o.push(tx(440, (yb5 + yb2) / 2, 'Repeats', { size: 15, fill: C.rust, weight: 700 }));
  col(500, 370, 'Urban degradation', [
    'Rapid urbanisation',
    'Infrastructure lags behind',
    'No sewerage, drainage or waste collection',
    'Polluted water, blocked drains, floods, disease',
  ], C.tealLight, C.tealDark, [48, 48, 62, 62]);
  const H = rural[4][1] + 40;
  return svg(W, H, 'Two chains of environmental degradation', o.join('\n'));
}

export const figures = [
  { name: '01-degradation-chains', after: '## Factors in the degradation of urban environments', svg: chains(),
    alt: 'Two flow charts. Rural degradation: overpopulation leads to shorter fallows, farming of steep or dry land and fuelwood cutting, then loss of cover and nutrients, then erosion and lower yields, then more clearance, which repeats the cycle. Urban degradation: rapid urbanisation, infrastructure lags behind, no sewerage, drainage or waste collection, then polluted water, blocked drains, floods and disease.',
    caption: 'The rural degradation chain loops back to more clearance; the urban chain runs from rapid urbanisation to polluted water, blocked drains, floods and disease.' },
];
