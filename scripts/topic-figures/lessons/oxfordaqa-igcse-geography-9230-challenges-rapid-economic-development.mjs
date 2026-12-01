// Figures for OxfordAQA International GCSE Geography 9230, Challenges of rapid economic development (3.2.2.2).
// Dates are the lesson's own: reforms 1978, SEZs from 1980, WTO 2001, Belt and Road 2013, tariffs 2018, one-child policy 1979-2015.
import { C, svg, t } from '../style.mjs';
import { line, dot, rect, note } from '../shapes.mjs';
import { wt } from './oxfordaqa-igcse-geography-9230-helpers.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-challenges-rapid-economic-development';
const W = 900;

function timeline() {
  const o = [];
  const y0 = 275;
  o.push(line(60, y0, 840, y0, C.ink, 4));
  const ev = [
    [110, '1978', 'Reforms begin', 'The "open door" policy ends China’s relative closure to the world.', C.tealLight, C.tealDark, 'up'],
    [280, '1980', 'Special economic zones', 'Begin with Shenzhen to attract foreign companies (TNCs).', C.cream, C.olive, 'down'],
    [450, '2001', 'Joins the WTO', 'Opens more markets; China becomes the largest exporter of goods.', '#dfe9f6', C.blue, 'up'],
    [620, '2013', 'Belt and Road Initiative', 'Funds ports, railways and roads across Asia, Africa and Europe.', '#f3d9c8', C.rust, 'down'],
    [790, '2018', 'Tariffs', 'Trade disputes with the USA show interdependence can bring tension.', C.cream, C.olive, 'up'],
  ];
  ev.forEach(([x, yr, head, txt, fill, edge, side]) => {
    const w = 200, cx = Math.min(Math.max(x, 60 + w / 2 - 20), 840 - w / 2 + 20), bx = cx - w / 2;
    const by = side === 'up' ? 90 : 328, bh = 152;
    o.push(line(x, side === 'up' ? by + bh : y0 + 8, x, side === 'up' ? y0 - 8 : by, edge, 3));
    o.push(rect(bx, by, w, bh, fill, edge, 3, 14));
    o.push(t(bx + 14, by + 30, yr, { size: 22, weight: 700, fill: edge }));
    o.push(t(bx + 14, by + 54, head, { size: 14, weight: 700 }));
    o.push(wt(bx + 14, by + 76, txt, 22, { size: 13.5 }, 18).svg);
    o.push(dot(x, y0, edge, 10));
  });
  // one-child policy span
  o.push(rect(195, 512, 493, 30, '#ffffff', C.rust, 3, 8));
  o.push(t(441, 533, 'One-child policy, 1979 to 2015', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(line(195, 504, 195, 512, C.rust, 2), line(688, 504, 688, 512, C.rust, 2));
  o.push(t(450, 576, 'Ticks are in date order, not to scale.', { size: 14, anchor: 'middle', fill: C.muted }));
  const n = note(50, 600, 800, [
    'Dates earn marks: say when reforms and events happened.',
    ['Reforms from 1978 turned a poor, mostly rural economy into the largest manufacturing country.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 600 + n.height + 40, 'China: how the economy opened up', o.join('\n'));
}

export const figures = [
  { name: '01-opening-up-timeline', after: '## Case study: China', svg: timeline(),
    alt: 'Timeline of China’s opening up: reforms in 1978, special economic zones from 1980, WTO entry in 2001, Belt and Road in 2013 and tariffs from 2018, with the one-child policy 1979 to 2015 as a bar below.',
    caption: 'Key dates in China’s economic development, from the lesson. The ticks are in date order, not to scale.' },
];
