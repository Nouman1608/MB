// Figures for IB DP Business 4.1 Introduction to marketing.
// Content is the lesson's own formulae and its share-against-growth grid; no example numbers.
import { C, t, arrow, fin, box, row, rect } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-4-1';

function grid() {
  const o = [];
  const f = row(50, 100, [395, 395], [
    { title: 'Market share (%)', body: 'business sales ÷ total market sales × 100 (by value: revenue; by volume: units)', tone: 'cream', size: 15 },
    { title: 'Market growth (%)', body: '(market size this period − market size last period) ÷ market size last period × 100', tone: 'cream', size: 15 },
  ], 10);
  o.push(f.svg);
  const y = 100 + f.h + 50;
  const x0 = 200, w = 320, h = 118;
  o.push(t(x0 + w / 2 + 5, y - 16, 'Market growing', { size: 18, weight: 700, anchor: 'middle' }), t(x0 + w * 1.5 + 15, y - 16, 'Market shrinking', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(x0 - 14, y + h / 2 + 6, 'Share rising', { size: 18, weight: 700, anchor: 'end' }), t(x0 - 14, y + h * 1.5 + 16, 'Share falling', { size: 18, weight: 700, anchor: 'end' }));
  const cells = [
    ['Strong position', 'The business is outpacing a growing market.', '#dce9e7', C.tealDark],
    ['Mixed', 'A bigger slice of a smaller market.', C.cream, C.olive],
    ['Mixed', 'Sales may still rise, but rivals capture more of the growth.', C.cream, C.olive],
    ['Weak position', 'Losing ground in a shrinking market.', '#f3d9c8', C.rust],
  ];
  cells.forEach(([h1, b, fill, edge], i) => {
    const cx = x0 + (i % 2) * (w + 10), cy = y + Math.floor(i / 2) * (h + 10);
    o.push(box(cx, cy, w, { title: h1, body: b, tone: 'white', fill, edge, tcol: edge, h, size: 15 }).svg);
  });
  return fin('Reading market share against market growth', o, y + 2 * h + 10 + 32, [
    'Value share above volume share: the business charges more than the market average.',
    'Volume share above value share: it charges less than the market average.',
    'Use the same measure and the same period on top and bottom of each formula.',
  ]);
}

export const figures = [
  { name: '01-share-against-growth', after: '## Reading share against growth', svg: grid(),
    alt: 'Market share and market growth formulae above a two by two grid. Share rising in a growing market is a strong position. Share rising in a shrinking market is mixed: a bigger slice of a smaller market. Share falling in a growing market is mixed: rivals capture more of the growth. Share falling in a shrinking market is a weak position. Value share above volume share means the business charges more than the market average.',
    caption: 'Market share read against market growth: strong, mixed or weak.' },
];
