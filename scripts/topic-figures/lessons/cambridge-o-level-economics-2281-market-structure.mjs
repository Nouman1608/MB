// Figure for Cambridge O Level Economics 2281, Market structure (3.8): competitive markets and monopoly.
import { C, svg, t, rect, lbox, note, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-market-structure';

function compare() {
  const o = [];
  o.push(lbox(40, 96, 410, 250, 'Competitive market', [
    'Many firms, each with a small share', 'Price: low (dearer firms lose customers)', 'Quality: high', 'Choice: wide',
    'Profit: low in the long run, because', 'entry competes it away'], { fill: C.tealLight, edge: C.tealDark, size: 17, lh: 30 }));
  o.push(lbox(470, 96, 390, 250, 'Monopoly', [
    'One seller, or one dominant seller', 'No close substitutes', 'Barriers to entry', 'A price maker',
    'High profit can last in the long run'], { fill: ORANGE, edge: C.rust, size: 17, lh: 30 }));
  const n = note(40, 372, 820, [
    'Barriers to entry that protect a monopoly:',
    ['legal (patents, licences); high start-up costs; economies of scale;', { fill: C.rust }],
    ['control of resources or outlets; brand loyalty and advertising.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 372 + n.height + 36, 'Competitive markets and monopoly compared', o.join('\n'));
}

export const figures = [
  { name: '01-competition-and-monopoly', after: '## 3.8.2 Monopoly markets', svg: compare(),
    alt: 'Two columns. In a competitive market there are many firms with small shares, price is low, quality is high, choice is wide and profit is low in the long run because entry competes it away. In a monopoly there is one seller or one dominant seller, no close substitutes, barriers to entry, the firm is a price maker and high profit can last. A panel lists barriers to entry: legal, high start-up costs, economies of scale, control of resources or outlets, and brand loyalty and advertising.',
    caption: 'Competition keeps price and profit down; barriers to entry let a monopoly keep both up.' },
];
