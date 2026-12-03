// Figure for AQA GCSE Economics 8136, Exchange rates (3.2.3.x). The lesson's event: foreign demand for UK whisky and cars rises.
import { C, svg, t } from '../style.mjs';
import { axes, dash, line, dot } from '../shapes.mjs';
import { card, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-exchange-rates';

function market() {
  const o = [];
  const x0 = 100, y0 = 440, w = 480, h = 330;
  o.push(axes(x0, y0, w, h, 'Quantity of pounds', 'Exchange rate ($ per £)'));
  const m = 250 / 390;
  const S = (x) => 400 - m * (x - 150);
  const D = (x) => 150 + m * (x - 150);
  const D1 = (x) => 150 + m * (x - 250);
  o.push(line(150, S(150), 540, S(540), C.tealDark, 4));
  o.push(line(150, D(150), 540, D(540), C.blue, 4));
  o.push(line(250, D1(250), 570, D1(570), C.rust, 4));
  // equilibria
  const e0x = (400 + m * 150 - 150 + m * 150) / (2 * m); // S = D
  const e0y = S(e0x);
  const e1x = (400 + m * 150 + m * 250 - 150) / (2 * m); // S = D1
  const e1y = S(e1x);
  o.push(dash(x0, e0y, e0x, e0y, C.ink), dash(e0x, e0y, e0x, y0, C.ink));
  o.push(dash(x0, e1y, e1x, e1y, C.rust), dash(e1x, e1y, e1x, y0, C.rust));
  o.push(dot(e0x, e0y, C.mustard), dot(e1x, e1y, C.mustard));
  o.push(t(x0 - 10, e0y + 18, 'old rate', { size: 14, anchor: 'end' }));
  o.push(t(x0 - 10, e1y - 4, 'new rate', { size: 14, anchor: 'end', weight: 700, fill: C.rust }));
  o.push(t(548, S(540) - 4, 'S', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(548, D(540) + 8, 'D', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(578, D1(570) + 6, 'D1', { size: 20, weight: 700, fill: C.rust }));
  o.push(arrow(212, D(212) + 4, 292, D(212) + 4, { color: C.rust, marker: 'ahR', w: 4 }));
  const px = 640, pw = 240;
  const c1 = card(px, 110, pw, { title: 'Foreign demand for UK whisky and cars rises', body: ['Demand for pounds shifts right (D to D1).', 'The exchange rate rises: the pound appreciates.'], fill: C.tealLight, edge: C.tealDark, tsize: 18, bsize: 15 });
  o.push(c1.svg);
  const c2 = card(px, 110 + c1.h + 20, pw, { title: 'Two rules', body: ['Anything that makes foreigners want UK things raises demand for pounds.', 'Anything that makes UK residents want foreign things raises the supply of pounds.'], fill: C.cream, edge: C.olive, tsize: 18, bsize: 15 });
  o.push(c2.svg);
  return svg(W, 560, 'The market for pounds: demand rises', o.join('\n'));
}

export const figures = [{
  name: '01-market-for-pounds',
  after: '## Five causes of change: which curve moves?',
  svg: market(),
  alt: 'Supply and demand diagram for pounds. The demand curve for pounds shifts right when foreign demand for UK whisky and cars rises, so the exchange rate rises and the pound appreciates.',
  caption: 'When people abroad want more UK goods, demand for pounds shifts right and the pound appreciates.',
}];
