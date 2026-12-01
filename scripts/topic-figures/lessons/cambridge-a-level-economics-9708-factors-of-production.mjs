// Cambridge A Level Economics 9708, 1.3 Factors of production: each factor and its reward.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-factors-of-production';

function rewards() {
  const o = [];
  o.push(cap(80, 126, 'Factor of production', C.tealDark, 18));
  o.push(cap(430, 126, 'Reward', C.tealDark, 18));
  o.push(cap(620, 126, 'Contracted in advance?', C.tealDark, 18));
  const rows = [
    ['Land', 'All natural resources', 'Rent', 'Usually'],
    ['Labour', 'Human physical and mental effort', 'Wages', 'Usually'],
    ['Capital', 'Man-made goods used to produce others', 'Interest', 'Usually'],
    ['Enterprise', 'Risk-taking and organisation', 'Profit', 'No: the residual, may be negative'],
  ];
  rows.forEach(([f, d, r, c], i) => {
    const y = 140 + i * 92;
    const ent = i === 3;
    o.push(box(30, y, 330, 76, [f, d], { fill: ent ? C.cream : C.tealLight, size: 16 }));
    o.push(arr(364, y + 38, 416, y + 38, ent ? 'rust' : 'teal'));
    o.push(box(420, y, 150, 76, r, { fill: ent ? C.cream : C.tealLight, size: 20 }));
    o.push(box(590, y, 280, 76, c, { fill: '#fff', size: 16, weight: ent ? 700 : 400, ink: ent ? C.rust : C.ink }));
  });
  o.push(panel(30, 520, 840, 100, '#fff', C.panelEdge));
  o.push(cap(450, 552, 'Profit is what is left after the other factors are paid', C.ink, 18, 'middle'));
  o.push(t(450, 582, 'Profit = revenue - rent - wages - interest - other costs (for example supplies from other firms)', { size: 16, anchor: 'middle' }));
  o.push(t(450, 606, 'If revenue falls and the contracted payments stay the same, profit can turn into a loss.', { size: 16, anchor: 'middle', fill: C.rust }));
  return svg(900, 650, 'The factors of production and their rewards', o.join('\n'));
}

export const figures = [
  { name: '01-factors-and-rewards', after: '## 1.3.3 Rewards to the factors', svg: rewards(),
    alt: 'Four rows pairing each factor of production with its reward: land earns rent, labour earns wages, capital earns interest, and enterprise earns profit. Rent, wages and interest are usually contracted in advance; profit is the residual left after other factors are paid and may be negative.',
    caption: 'Land earns rent, labour wages, capital interest and enterprise profit, the uncontracted residual.' },
];
