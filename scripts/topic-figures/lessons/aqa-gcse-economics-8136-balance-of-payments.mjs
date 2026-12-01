// Figure for AQA GCSE Economics 8136, Balance of payments (3.2.2.5). No invented numbers: structure and examples are the lesson's own.
import { C, svg, t } from '../style.mjs';
import { rect, line } from '../shapes.mjs';
import { card, label, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-balance-of-payments';

function structure() {
  const o = [];
  const cw = 200, gap = 20, x0 = 20, y = 110;
  const cards = [
    ['Trade in goods', 'Exports of goods minus imports of goods', 'A German firm buys UK-made cars: credit', C.cream, C.olive],
    ['Trade in services', 'Exports of services minus imports of services', 'A UK family holidays in Spain: debit (an import)', C.cream, C.olive],
    ['Primary income', 'Net income from abroad: profits, interest, dividends', 'A UK company receives profits from its factory in India: credit', C.tealLight, C.tealDark],
    ['Secondary income', 'Net transfers with nothing traded in return', 'UK government aid to another country: debit', C.tealLight, C.tealDark],
  ];
  const h = 220;
  cards.forEach(([ti, def, ex, fill, edge], i) => {
    const x = x0 + i * (cw + gap);
    o.push(card(x, y, cw, { title: ti, body: [def, 'e.g. ' + ex], fill, edge, h, tsize: 20, bsize: 15 }).svg);
  });
  const by = y + h + 18;
  const br = (yy, xa, xb, col) => o.push(line(xa, yy, xb, yy, col, 4), line(xa, yy - 10, xa, yy, col, 4), line(xb, yy - 10, xb, yy, col, 4));
  br(by, x0 + 6, x0 + 2 * cw + gap - 6, C.olive);
  o.push(rect(x0 + 6, by + 22, 2 * cw + gap - 12, 66, '#ffffff', C.olive, 3, 12));
  o.push(t(x0 + cw + gap / 2, by + 50, 'Balance of trade =', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }), t(x0 + cw + gap / 2, by + 74, 'goods balance + services balance', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  const by2 = by + 112;
  br(by2, x0 + 6, x0 + 4 * cw + 3 * gap - 6, C.tealDark);
  o.push(rect(x0 + 6, by2 + 22, 4 * cw + 3 * gap - 12, 56, '#ffffff', C.tealDark, 3, 12));
  o.push(label(W / 2, by2 + 56, 'Current account balance = balance of trade + net primary income + net secondary income', { size: 16, width: 840, fill: C.tealDark }));
  const ky = by2 + 100;
  o.push(rect(20, ky, 425, 90, '#e3efe1', C.grass, 3, 12));
  o.push(t(36, ky + 34, 'Credit (+): money comes into the country', { size: 17, weight: 700 }));
  o.push(t(36, ky + 62, 'Foreigners pay UK residents', { size: 15 }));
  o.push(rect(455, ky, 425, 90, '#f3d9c8', C.rust, 3, 12));
  o.push(t(471, ky + 34, 'Debit (−): money goes out of the country', { size: 17, weight: 700 }));
  o.push(t(471, ky + 62, 'UK residents pay foreigners', { size: 15 }));
  const ny = ky + 110;
  o.push(t(W / 2, ny + 20, 'Follow the money, not the goods or people. A negative balance is a deficit; a positive one is a surplus.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(W, ny + 50, 'The four parts of the current account', o.join('\n'));
}

export const figures = [{
  name: '01-current-account-parts',
  after: '## Building the balances',
  svg: structure(),
  alt: 'Diagram of the four parts of the current account: trade in goods and trade in services add to the balance of trade, and with net primary income and net secondary income they give the current account balance. A credit is money coming in and a debit is money going out.',
  caption: 'The current account has four parts. Decide for each flow whether money comes into the country (credit) or goes out (debit).',
}];
