// Figures for OCR A Level Business H431, Ratio analysis: Marsden Textiles plc Year 2 ratios.
import { C, svg, t, fin, table, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-ratio-analysis';

function ratios() {
  // Year 2 data (lesson); recomputed to check the values printed in the notes.
  const rev = 2400000, cos = 1560000, gp = 840000, op = 300000, int = 40000, pfy = 208000, div = 80000;
  const nca = 1238000, inv = 270000, rec = 360000, ca = 660000, cl = 330000, ncl = 450000, eq = 1118000, sh = 500000, price = 5.2;
  const ce = eq + ncl;
  const r = (v, d) => +v.toFixed(d);
  same(r(ca / cl, 2), 2.00, 'cr'); same(r((ca - inv) / cl, 2), 1.18, 'at'); same(r(ncl / ce * 100, 1), 28.7, 'gear');
  same(r(op / int, 1), 7.5, 'ic'); same(r(rec / rev * 365, 1), 54.8, 'dd'); same(r(cos / inv, 2), 5.78, 'st');
  same(r(gp / rev * 100, 1), 35.0, 'gpm'); same(r(pfy / rev * 100, 1), 8.7, 'npm'); same(r(op / ce * 100, 1), 19.1, 'roce');
  const eps = pfy / sh * 100; same(r(eps, 1), 41.6, 'eps'); same(r(div / sh * 100 / (price * 100) * 100, 1), 3.1, 'yield'); same(r(price * 100 / eps, 1), 12.5, 'pe');
  // Year 1 comparatives printed in the notes
  same(r(575 / 235, 2), 2.45, 'cr1'); same(r(290 / 2150 * 365, 1), 49.2, 'dd1'); same(r(1376 / 215, 2), 6.40, 'st1'); same(r(774 / 2150 * 100, 1), 36.0, 'gpm1');
  const g = (s, f) => ({ s, fill: f, bold: true });
  const L = '#dce9e7', Y = '#f2e7b8', B = '#dfe9f6', R = '#f3d9c8', G = '#e6efd9';
  const row = (grp, f, name, form, res) => [g(grp, f), { s: name, fill: f, bold: true }, { s: form, fill: f }, { s: res, fill: f, bold: true }];
  const rows = [
    ['Group', 'Ratio', 'Standard formula', 'Year 2'],
    row('Liquidity', L, 'Current ratio', 'Current assets ÷ current liabilities', '2.00 (Year 1: 2.45)'),
    row('', L, 'Acid test', '(Current assets − inventory) ÷ current liabilities', '1.18'),
    row('Solvency', Y, 'Gearing', 'Non-current liabilities ÷ capital employed × 100', '28.7%'),
    row('', Y, 'Interest cover', 'Operating profit ÷ interest', '7.5 times'),
    row('Efficiency', B, 'Debtor days', 'Receivables ÷ revenue × 365', '54.8 days (Year 1: 49.2)'),
    row('', B, 'Stock turnover', 'Cost of sales ÷ inventory', '5.78 times (Year 1: 6.40)'),
    row('Profitability', R, 'Gross profit margin', 'Gross profit ÷ revenue × 100', '35.0% (Year 1: 36.0%)'),
    row('', R, 'Net profit margin', 'Profit for the year ÷ revenue × 100', '8.7%'),
    row('', R, 'ROCE', 'Operating profit ÷ capital employed × 100', '19.1%'),
    row('Shareholder', G, 'Earnings per share', 'Profit for the year ÷ number of shares', '41.6p'),
    row('', G, 'Dividend yield', 'Dividend per share ÷ share price × 100', '3.1%'),
    row('', G, 'Price/earnings', 'Share price ÷ earnings per share', '12.5'),
  ];
  const tb = table(30, 110, [{ w: 110 }, { w: 165 }, { w: 300 }, { w: 265 }], rows, { size: 15, pad: 8, zebra: false });
  return fin('Marsden Textiles plc: Year 2 ratios', [tb.svg], 110 + tb.h + 22, [
    'Capital employed = equity + non-current liabilities',
    'Profitable and not over-borrowed, but cash is tied up.',
  ]);
}

export const figures = [
  { name: '01-marsden-yr2', after: '## Evaluating the financial position', svg: ratios(),
    alt: 'Table of Marsden Textiles plc ratios for Year 2 with the standard formula for each. Liquidity: current ratio 2.00 (Year 1: 2.45), acid test 1.18. Solvency: gearing 28.7 percent, interest cover 7.5 times. Efficiency: debtor days 54.8 (Year 1: 49.2), stock turnover 5.78 times (Year 1: 6.40). Profitability: gross profit margin 35.0 percent (Year 1: 36.0), net profit margin 8.7 percent, ROCE 19.1 percent. Shareholder: earnings per share 41.6 pence, dividend yield 3.1 percent, price earnings ratio 12.5.',
    caption: 'Marsden Textiles plc: the standard formula and the Year 2 result for twelve ratios, with Year 1 shown for four.' },
];
