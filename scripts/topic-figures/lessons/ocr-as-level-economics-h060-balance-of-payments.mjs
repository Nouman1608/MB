// OCR AS Economics H060, Balance of payments: structure of the accounts (no numbers: lesson and notes use different invented countries).
import { C, svg, t, panel, card, arrow, rect, line } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-balance-of-payments';

function diagram() {
  const o = [];
  const top = card(130, 100, 640, { title: 'Balance of payments', body: ['A record of transactions between a country\'s residents and the rest of the world over a period.'], fill: C.tealLight, edge: C.tealDark, tsize: 20, bsize: 16 });
  o.push(top.svg);
  // current account panel
  const py = 100 + top.h + 30;
  const cw = 200, cy = py + 52;
  const subs = [
    ['Trade in goods', 'Exports and imports of tangible products.', C.cream, C.olive],
    ['Trade in services', 'Exports and imports of intangibles: tourism, finance, insurance, transport, education.', C.cream, C.olive],
    ['Primary income', 'Cross-border wages, interest, profits and dividends.', C.tealLight, C.tealDark],
    ['Secondary income', 'Cross-border transfers with nothing in return: remittances, aid, contributions to international bodies.', C.tealLight, C.tealDark],
  ];
  let hmax = 0;
  const cs = subs.map(([ti, b, f, e], i) => card(40 + i * (cw + 8), cy, cw, { title: ti, body: [b], fill: f, edge: e, tsize: 18, bsize: 15 }));
  hmax = Math.max(...cs.map((c) => c.h));
  const ph = 52 + hmax + 10 + 110;
  o.push(rect(20, py, 860, ph, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(40, py + 34, 'Current account', { size: 22, weight: 700 }));
  subs.forEach(([ti, b, f, e], i) => { o.push(card(40 + i * (cw + 8), cy, cw, { title: ti, body: [b], fill: f, edge: e, tsize: 18, bsize: 15, h: hmax }).svg); });
  const by = cy + hmax + 10;
  // bracket under goods + services
  o.push(line(48, by, 48 + 2 * cw + 8 - 16, by, C.olive, 3));
  o.push(line(48, by - 8, 48, by, C.olive, 3), line(48 + 2 * cw + 8 - 16, by - 8, 48 + 2 * cw + 8 - 16, by, C.olive, 3));
  o.push(t(40 + cw + 4, by + 26, 'Balance of trade = goods balance + services balance', { size: 15, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(450, by + 62, 'Current account = balance of trade + primary income balance + secondary income balance', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(450, by + 90, 'Each balance is credits minus debits.', { size: 16, fill: C.muted, anchor: 'middle' }));
  const y2 = py + ph + 24;
  const f1 = card(20, y2, 425, { title: 'Financial account', body: ['Cross-border purchases of assets and borrowing: direct investment, portfolio investment, loans.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 });
  const f2 = card(455, y2, 425, { title: 'Capital account', body: ['Small capital transfers, such as debt forgiveness.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15, h: f1.h });
  o.push(f1.svg, f2.svg);
  o.push(t(450, y2 + f1.h + 34, 'Credit: a flow of money into the country (exports, income received). Debit: a flow out (imports, income paid).', { size: 15, fill: C.muted, anchor: 'middle' }));
  return svg(900, Math.ceil(y2 + f1.h + 60), 'The balance of payments and its accounts', o.join('\n'));
}

export const figures = [{
  name: '01-accounts-structure',
  after: '## 2. The four components of the current account',
  svg: diagram(),
  alt: 'Structure diagram of the balance of payments. The current account has four components: trade in goods, trade in services (together the balance of trade), primary income and secondary income. The financial account and capital account sit beside it. Each balance is credits minus debits.',
  caption: 'The current account has four components; each balance is credits minus debits, and the financial and capital accounts are separate.',
}];
