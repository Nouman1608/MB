// Figure for Cambridge O Level Economics 2281, The factors of production (1.2): factor, quick test, reward.
import { C, svg, t, rect, note, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-the-factors-of-production';

function factors() {
  const o = [];
  const cards = [
    ['Land', 'provided by nature?', 'Rent', C.tealLight, C.tealDark],
    ['Labour', 'human effort?', 'Wages', C.cream, C.olive],
    ['Capital', 'made by people, used', 'to make something else?', 'Interest', BLUE, C.blue],
    ['Enterprise', 'organises the other factors', 'and bears the risk?', 'Profit', ORANGE, C.rust],
  ];
  cards.forEach((c, i) => {
    const reward = c[c.length - 3], edge = c[c.length - 1], fill = c[c.length - 2];
    const tests = c.slice(1, c.length - 3);
    const x = 50 + (i % 2) * 410, y = 100 + Math.floor(i / 2) * 175;
    o.push(rect(x, y, 390, 155, fill, edge, 3.5, 16));
    o.push(t(x + 24, y + 44, c[0], { size: 27, weight: 700 }));
    o.push(t(x + 24, y + 72, 'Quick test:', { size: 15, weight: 700, fill: C.muted }));
    tests.forEach((l, k) => o.push(t(x + 24, y + 94 + k * 21, l, { size: 17 })));
    o.push(rect(x + 230, y + 100, 140, 36, '#ffffff', edge, 2.5, 18));
    o.push(t(x + 300, y + 125, `reward: ${reward}`, { size: 16, weight: 700, anchor: 'middle', fill: edge }));
  });
  const n = note(50, 462, 800, [
    'Capital is defined by its use: a taxi is capital, a family car is not.',
    ['Enterprise bears the risk of the business, so profit is the reward for risk, not a certainty.', { fill: C.tealDark }],
    ['Land, labour, capital and enterprise are the resources used to produce goods and services.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 462 + n.height + 36, 'The four factors of production and their rewards', o.join('\n'));
}

export const figures = [
  { name: '01-factors-and-rewards', after: '## 1.2.1 The four factors and their rewards', svg: factors(),
    alt: 'Four cards for the factors of production with a quick test and the reward. Land is provided by nature and earns rent. Labour is human effort and earns wages. Capital is made by people and used to make something else and earns interest. Enterprise organises the other factors and bears the risk and earns profit.',
    caption: 'Land earns rent, labour wages, capital interest and enterprise profit.' },
];
