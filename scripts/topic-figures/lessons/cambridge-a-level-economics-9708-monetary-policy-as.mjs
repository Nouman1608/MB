// Cambridge A Level Economics 9708, 5.3 Monetary policy: how a rise in interest rates reaches aggregate demand.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-monetary-policy-as';

function transmission() {
  const o = [];
  o.push(box(300, 112, 300, 50, 'Interest rates rise', { fill: C.cream, size: 20 }));
  const rows = [
    ['Cost of borrowing up', 'Less credit spending', 'C falls'],
    ['Reward for saving up', 'More saving', 'C falls'],
    ['Fewer projects pay', 'Less investment', 'I falls'],
    ['Money flows in', 'Currency appreciates', 'X falls, M rises'],
  ];
  rows.forEach(([a, b, c], i) => {
    const y = 196 + i * 82;
    o.push(box(30, y, 250, 60, a, { fill: C.tealLight, size: 17 }));
    o.push(arr(284, y + 30, 336, y + 30, 'ink'));
    o.push(box(340, y, 250, 60, b, { fill: C.tealLight, size: 17 }));
    o.push(arr(594, y + 30, 646, y + 30, 'ink'));
    o.push(box(650, y, 220, 60, c, { fill: C.sand, size: 17 }));
  });
  o.push(arr(450, 164, 450, 192, 'ink'));
  o.push(arr(760, 530, 760, 566, 'rust'));
  o.push(cap(740, 556, 'All four routes', C.ink, 16, 'end'));
  o.push(box(560, 570, 310, 60, 'AD shifts left', { fill: C.mustard, size: 22 }));
  o.push(panel(30, 570, 500, 60, '#fff', C.panelEdge));
  o.push(t(280, 596, 'A cut in rates reverses every arrow:', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(280, 618, 'AD shifts right (expansionary).', { size: 16, anchor: 'middle' }));
  return svg(900, 660, 'How a rise in interest rates reduces AD', o.join('\n'));
}

export const figures = [
  { name: '01-rate-rise-transmission', after: '## 5.3.2 How each tool reaches aggregate demand', svg: transmission(),
    alt: 'Flow diagram. A rise in interest rates acts through four routes: the cost of borrowing rises so credit spending falls and consumption falls; the reward for saving rises so saving rises and consumption falls; fewer projects pay so investment falls; money flows in so the currency appreciates, exports fall and imports rise. All four shift aggregate demand left. A cut in rates reverses every arrow.',
    caption: 'A rise in interest rates shifts AD left through consumption, investment and the exchange rate.' },
];
