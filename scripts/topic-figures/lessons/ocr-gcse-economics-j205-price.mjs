// Figure for OCR GCSE Economics J205, Price (2.4). Equilibrium price, with a shortage below it and a surplus above it; no numbers.
import { C, svg, t, axes, dash, line, dot, card, arrow, W, px, py } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-price';

function eq() {
  const o = [];
  const x0 = 110, y0 = 440;
  o.push(axes(x0, y0, 480, 340, 'Quantity', 'Price'));
  const S = (u) => 0.2 + 0.7 * u;
  const D = (u) => 0.95 - 0.7 * u;
  const e = (0.95 - 0.2) / 1.4; // 0.5357
  const ep = S(e);
  o.push(line(px(0.05), py(S(0.05)), px(0.9), py(S(0.9)), C.tealDark, 4));
  o.push(line(px(0.05), py(D(0.05)), px(0.9), py(D(0.9)), C.blue, 4));
  o.push(t(px(0.9) + 8, py(S(0.9)) + 6, 'S', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(px(0.9) + 8, py(D(0.9)) + 18, 'D', { size: 22, weight: 700, fill: C.blue }));
  o.push(dash(x0, py(ep), px(e), py(ep)), dash(px(e), py(ep), px(e), y0));
  o.push(dot(px(e), py(ep)));
  o.push(t(x0 - 10, py(ep) + 6, 'P1', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(px(e), y0 + 26, 'Q1', { size: 18, weight: 700, anchor: 'middle' }));
  // shortage at low price
  const pl = 0.38, ql = (pl - 0.2) / 0.7, qdl = (0.95 - pl) / 0.7;
  o.push(line(px(ql), py(pl), px(qdl), py(pl), C.rust, 5));
  o.push(t(px(e) - 14, py(pl) + 26, 'shortage', { size: 16, weight: 700, anchor: 'end', fill: C.rust }));
  // surplus at high price
  const ph = 0.72, qsh = (ph - 0.2) / 0.7, qdh = (0.95 - ph) / 0.7;
  o.push(line(px(qdh), py(ph), px(qsh), py(ph), C.olive, 5));
  o.push(t((px(qdh) + px(qsh)) / 2, py(ph) - 12, 'surplus', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  const cx = 650, cw = 235;
  const c1 = card(cx, 110, cw, { title: 'Price below P1', body: ['Quantity demanded is greater than quantity supplied: a shortage.', 'Buyers compete, so price rises.'], fill: '#f3d9c8', edge: C.rust, tsize: 18, bsize: 15 });
  const c2 = card(cx, 110 + c1.h + 16, cw, { title: 'Price above P1', body: ['Quantity supplied is greater than quantity demanded: a surplus.', 'Unsold stock, so price falls.'], fill: C.cream, edge: C.olive, tsize: 18, bsize: 15 });
  const c3 = card(cx, 110 + c1.h + c2.h + 32, cw, { title: 'At P1', body: ['Quantity demanded equals quantity supplied: equilibrium.'], fill: C.tealLight, edge: C.tealDark, tsize: 18, bsize: 15 });
  o.push(c1.svg, c2.svg, c3.svg);
  return svg(W, Math.max(540, 110 + c1.h + c2.h + c3.h + 32 + 24), 'Reaching equilibrium', o.join('\n'));
}

export const figures = [{
  name: '01-equilibrium',
  after: '## Equilibrium',
  svg: eq(),
  alt: 'Supply and demand diagram with equilibrium price P1 and quantity Q1. At a price below P1 there is a shortage and price rises; at a price above P1 there is a surplus and price falls.',
  caption: 'Market forces push price towards the level where demand equals supply.',
}];
