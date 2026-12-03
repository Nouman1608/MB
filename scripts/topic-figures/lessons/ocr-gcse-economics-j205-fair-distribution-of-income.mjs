// Figure for OCR GCSE Economics J205, Fair distribution of income (3.3). Income is a flow, wealth is a stock, and wealth feeds income; no numbers.
import { C, svg, t, card, arrow, W } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-fair-distribution-of-income';

function fig() {
  const o = [];
  const a = card(20, 100, 420, { title: 'Income: a flow', body: ['Money received over a period of time.', 'From work: wages, salaries, profit. From owning wealth: rent, interest, dividends. From government: benefits, state pensions.'], fill: C.tealLight, edge: C.tealDark, tsize: 20, bsize: 16 });
  const b = card(460, 100, 420, { title: 'Wealth: a stock', body: ['The value of assets owned at a point in time.', 'Net wealth = assets - liabilities, so it can be negative.'], fill: C.cream, edge: C.olive, tsize: 20, bsize: 16, h: a.h });
  o.push(a.svg, b.svg);
  const y = 100 + a.h + 40;
  o.push(t(450, y, 'How wealth feeds income', { size: 22, weight: 700, anchor: 'middle' }));
  const cw = 250, ch = 96, yy = y + 24, xs = [20, 325, 630];
  const labels = [['Wealth', 'Assets owned'], ['Income from wealth', 'Rent, interest, dividends'], ['More saving', 'Leads to more wealth']];
  labels.forEach(([h, s], i) => o.push(card(xs[i], yy, cw, { title: h, body: [s], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 16, h: ch }).svg));
  o.push(arrow(xs[0] + cw + 4, yy + ch / 2, xs[1] - 4, yy + ch / 2, { w: 4 }));
  o.push(arrow(xs[1] + cw + 4, yy + ch / 2, xs[2] - 4, yy + ch / 2, { w: 4 }));
  // return arrow underneath
  const ry = yy + ch + 26;
  o.push(`<path d="M ${xs[2] + cw / 2} ${yy + ch + 4} L ${xs[2] + cw / 2} ${ry} L ${xs[0] + cw / 2} ${ry} L ${xs[0] + cw / 2} ${yy + ch + 8}" fill="none" stroke="${C.tealDark}" stroke-width="4" marker-end="url(#ahT)"/>`);
  const d = card(20, ry + 28, 860, { title: 'Debt does the reverse', body: ['Interest payments drain income. So wealth is usually shared more unequally than income.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 17 });
  o.push(d.svg);
  return svg(W, Math.ceil(ry + 28 + d.h + 24), 'Income, wealth and the feedback loop', o.join('\n'));
}

export const figures = [{
  name: '01-income-wealth-loop',
  after: '## How wealth feeds income',
  svg: fig(),
  alt: 'Income is a flow of money over a period and wealth is a stock of assets at a point in time. A loop shows wealth producing rent, interest and dividends, which allow more saving and so more wealth, while debt does the reverse.',
  caption: 'Wealth produces income that can be saved into more wealth, while debt drains income.',
}];
