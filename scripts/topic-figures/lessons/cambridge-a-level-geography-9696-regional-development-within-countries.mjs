// Figure for Cambridge A Level Geography 9696, 14.3 Regional development within countries: the cumulative causation chain, upward and in reverse.
import { C, svg, tx, card, arr } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-regional-development-within-countries';
const W = 900;

function chain() {
  const o = [];
  const bw = 145, bh = 88, gap = 24, x0 = 200;
  const colX = (k) => x0 + k * (bw + gap);
  const ty = 135, by = 290;
  o.push(tx(450, 112, 'Growth region: the cycle builds', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const box = (x, y, s, fill, edge) => o.push(card(x, y, bw, '', [[s, { size: 16 }]], { fill, edge, h: bh }).svg);
  box(30, ty, 'Initial advantage', C.cream, C.olive);
  const top = ['New industry', 'Jobs and in-migration', 'Multiplier effect', 'Agglomeration economies'];
  top.forEach((s, k) => box(colX(k), ty, s, C.tealLight, C.tealDark));
  box(colX(3), by, 'Higher tax revenue', C.tealLight, C.tealDark);
  box(colX(2), by, 'Better infrastructure and skills', C.tealLight, C.tealDark);
  box(colX(1), by, 'More investment', C.tealLight, C.tealDark);
  o.push(arr(177, ty + bh / 2, colX(0) - 2, ty + bh / 2));
  for (let k = 0; k < 3; k++) o.push(arr(colX(k) + bw + 2, ty + bh / 2, colX(k + 1) - 2, ty + bh / 2));
  o.push(arr(colX(3) + bw / 2, ty + bh + 2, colX(3) + bw / 2, by - 2));
  o.push(arr(colX(3) - 2, by + bh / 2, colX(2) + bw + 2, by + bh / 2));
  o.push(arr(colX(2) - 2, by + bh / 2, colX(1) + bw + 2, by + bh / 2));
  o.push(`<path d="M${colX(1) - 2},${by + bh / 2} L${colX(0) + bw / 2},${by + bh / 2} L${colX(0) + bw / 2},${ty + bh + 2}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahR)"/>`);
  o.push(tx(colX(0) + bw / 2 - 10, by + bh / 2 + 28, 'Cycle repeats', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  // reverse chain
  o.push(tx(450, 435, 'Declining region: the same logic in reverse', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  const dec = ['Job losses', 'Less spending', 'Lower tax revenue', 'Poorer services', 'Out-migration'];
  const dw = 140, dg = 35, dx0 = 30 + (840 - (5 * dw + 4 * dg)) / 2, dy = 460;
  dec.forEach((s, k) => o.push(card(dx0 + k * (dw + dg), dy, dw, '', [[s, { size: 16 }]], { fill: '#f3d9c8', edge: C.rust, h: 68 }).svg));
  for (let k = 0; k < 4; k++) o.push(arr(dx0 + k * (dw + dg) + dw + 2, dy + 34, dx0 + (k + 1) * (dw + dg) - 2, dy + 34, { color: C.rust, marker: 'ahR' }));
  return svg(W, 550, 'Cumulative causation', o.join('\n'));
}

export const figures = [
  { name: '01-cumulative-causation', after: '## Cumulative causation step by step', svg: chain(),
    alt: 'Flow chart of cumulative causation. In a growth region an initial advantage leads to new industry, jobs and in-migration, the multiplier effect, agglomeration economies, higher tax revenue, better infrastructure and skills, and more investment, and the cycle repeats. In a declining region the logic runs in reverse: job losses, less spending, lower tax revenue, poorer services and out-migration.',
    caption: 'Cumulative causation: the cycle builds in a growth region and works in reverse in a declining one.' },
];
