// Figure for AQA GCSE Economics 8136, Monetary policy (3.2.2.4). The lesson's five channels of a rise in interest rates; no invented numbers.
import { C, svg, t } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-monetary-policy';

function channels() {
  const o = [];
  const y0 = 100;
  o.push(rect(300, y0, 300, 54, C.mustard, C.ink, 3, 14));
  o.push(t(450, y0 + 36, 'Bank Rate rises', { size: 24, weight: 700, anchor: 'middle' }));
  const cy = y0 + 54 + 52, w = 270, h = 150, gx = 15;
  const items = [
    ['1. Borrowing', 'Loans, credit cards and variable-rate mortgages cost more, so households have less left to spend.'],
    ['2. Saving', 'Saving is more rewarding, so some households save a larger share of income and spend less.'],
    ['3. Business investment', 'Borrowing costs more, so fewer projects are worth doing and investment spending falls.'],
    ['4. Confidence and house prices', 'Dearer mortgages reduce demand for houses; homeowners who feel less wealthy spend less.'],
    ['5. Exchange rate', 'Higher rates attract savings from abroad, raising demand for pounds. A stronger pound makes imports cheaper in pounds.'],
  ];
  const cols = [30, 30 + w + gx, 30 + 2 * (w + gx)];
  items.forEach(([ti, b], i) => {
    const row = Math.floor(i / 3), col = i % 3;
    const x = row === 0 ? cols[col] : cols[col] + (w + gx) / 2;
    const y = cy + row * (h + 20);
    o.push(card(x, y, w, { title: ti, body: [b], fill: i === 4 ? '#dfe9f6' : C.tealLight, edge: i === 4 ? C.blue : C.tealDark, tsize: 18, bsize: 15, h }).svg);
  });
  o.push(arrow(450, y0 + 54 + 4, 450, cy - 6, { w: 4 }));
  const ry = cy + 2 * h + 20 + 60;
  const bottom = cy + 2 * h + 20 + 14;
  o.push(arrow(450, bottom, 450, ry - 6, { w: 4 }));
  o.push(rect(120, ry, 660, 92, C.cream, C.olive, 3, 14));
  o.push(t(450, ry + 36, 'All five channels reduce total demand', { size: 21, weight: 700, anchor: 'middle' }));
  o.push(t(450, ry + 64, 'Firms face less pressure to raise prices, so demand-pull inflation slows.', { size: 16, anchor: 'middle' }));
  o.push(t(450, ry + 130, 'A cut in interest rates works the other way.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(W, ry + 92 + 60, 'How a rise in interest rates reduces inflation', o.join('\n'));
}

export const figures = [{
  name: '01-five-channels',
  after: '## How a rise in interest rates reduces inflation',
  svg: channels(),
  alt: 'Diagram: a rise in Bank Rate works through five channels (borrowing, saving, business investment, confidence and house prices, and the exchange rate). All reduce total demand, so demand-pull inflation slows.',
  caption: 'A higher Bank Rate works through five channels; each one reduces total demand and so slows demand-pull inflation.',
}];
