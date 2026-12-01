// Figure for OCR GCSE Economics J205, Exchange rates (4.3). The market for pounds: demand shifts right and the pound appreciates; no numbers.
import { C, svg, t, axes, dash, line, dot, card, arrow, W, px, py } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-exchange-rates';

function market() {
  const o = [];
  const x0 = 110, y0 = 440;
  o.push(axes(x0, y0, 480, 340, 'Quantity of pounds', 'Price of £ (€ per £)'));
  const S = (u) => 0.2 + 0.7 * u;
  const D = (u) => 0.95 - 0.7 * u;
  const D1 = (u) => 0.95 - 0.7 * (u - 0.2);
  o.push(line(px(0.05), py(S(0.05)), px(0.9), py(S(0.9)), C.tealDark, 4));
  o.push(line(px(0.05), py(D(0.05)), px(0.9), py(D(0.9)), C.blue, 4));
  o.push(line(px(0.25), py(D1(0.25)), px(1.0), py(D1(1.0)), C.rust, 4));
  const e0 = (0.95 - 0.2) / 1.4, e1 = (0.95 + 0.14 - 0.2) / 1.4;
  o.push(dash(x0, py(S(e0)), px(e0), py(S(e0))), dash(px(e0), py(S(e0)), px(e0), y0));
  o.push(dash(x0, py(S(e1)), px(e1), py(S(e1)), C.rust), dash(px(e1), py(S(e1)), px(e1), y0, C.rust));
  o.push(dot(px(e0), py(S(e0))), dot(px(e1), py(S(e1))));
  o.push(t(x0 - 10, py(S(e0)) + 22, 'old rate', { size: 14, anchor: 'end' }));
  o.push(t(x0 - 10, py(S(e1)) - 4, 'new rate', { size: 14, anchor: 'end', weight: 700, fill: C.rust }));
  o.push(t(px(0.9) + 8, py(S(0.9)) + 6, 'S', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(px(0.9) + 8, py(D(0.9)) + 18, 'D', { size: 22, weight: 700, fill: C.blue }));
  o.push(t(px(1.0) + 8, py(D1(1.0)) + 16, 'D1', { size: 22, weight: 700, fill: C.rust }));
  o.push(arrow(px(0.32) + 12, py(D(0.32)), px(0.52) - 12, py(D(0.32)), { color: C.rust, marker: 'ahR', w: 4 }));
  const cx = 650, cw = 235;
  const c1 = card(cx, 110, cw, { title: 'Demand for pounds shifts right', body: ['For example, overseas demand for UK exports rises or more foreign tourists visit.', 'The rate rises: the pound appreciates.'], fill: C.tealLight, edge: C.tealDark, tsize: 17, bsize: 15 });
  const c2 = card(cx, 110 + c1.h + 16, cw, { title: 'Supply of pounds shifts right', body: ['For example, UK households buy more imports.', 'The rate falls: the pound depreciates.'], fill: '#f3d9c8', edge: C.rust, tsize: 17, bsize: 15 });
  const c3 = card(cx, 110 + c1.h + c2.h + 32, cw, { title: 'Write the chain', body: ['Cause, curve, direction, new rate, appreciation or depreciation.'], fill: C.cream, edge: C.olive, tsize: 17, bsize: 15 });
  o.push(c1.svg, c2.svg, c3.svg);
  return svg(W, Math.max(560, 110 + c1.h + c2.h + c3.h + 32 + 24), 'The market for pounds', o.join('\n'));
}

export const figures = [{
  name: '01-market-for-pounds',
  after: '## Drawing and analysing the diagram',
  svg: market(),
  alt: 'Supply and demand diagram for pounds with exchange rate on the vertical axis. The demand curve shifts right from D to D1, so the exchange rate rises and the pound appreciates. Side notes give the opposite case, where supply of pounds shifts right and the pound depreciates.',
  caption: 'Demand for pounds shifting right raises the exchange rate; supply shifting right lowers it.',
}];
