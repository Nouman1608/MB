// Figures for OCR A Level Business H431, External influences on finance: four influences sized with a figure.
import { C, t, row, fin, same } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-external-influences-on-finance';

function sized() {
  // Interest rate
  same(600000 * 0.05, 30000, 'int0'); same(600000 * 0.07, 42000, 'int1'); same(210000 / 30000, 7, 'cov0'); same(210000 / 42000, 5, 'cov1');
  // Bad debts
  same(2000000 * 0.005, 10000, 'bd0'); same(2000000 * 0.02, 40000, 'bd1');
  // Tax
  same(260000 * 0.8, 208000, 'pat0'); same(260000 * 0.75, 195000, 'pat1');
  // Exchange rate
  same(500000 / 1.25, 400000, 'fx0'); same(Math.round(500000 / 1.1), 454545, 'fx1'); same(454545 - 400000, 54545, 'fxd');
  const card = (title, body, tone = 'teal') => ({ title, body, tone, size: 16, tsize: 19 });
  const r1 = row(50, 112, [400, 400], [
    card('Interest rates rise', ['£600,000 variable loan: 5% to 7%', 'Interest £30,000 to £42,000 (+£12,000)', 'Interest cover on £210,000 operating profit: 7.0 to 5.0']),
    card('Recession: bad debts', ['£2,000,000 of credit sales', 'Bad debts 0.5% to 2%: £10,000 to £40,000 (+£30,000)']),
  ], 20);
  const y2 = 112 + r1.h + 20;
  const r2 = row(50, y2, [400, 400], [
    card('Corporation tax rises', ['20% to 25% on profit before tax of £260,000', 'Profit after tax £208,000 to £195,000']),
    card('The pound falls', ['A $500,000 import', 'Cost £400,000 (at £1 = $1.25) rises to £454,545 (at £1 = $1.10): +£54,545']),
  ], 20);
  return fin('External influences on finance, sized with a figure', [r1.svg, r2.svg], y2 + r2.h + 24, [
    'All figures invented.',
    'Size the effect, then ask how fast and how lasting it is,',
    'whether the business can respond, and who gains and loses.',
  ]);
}

export const figures = [
  { name: '01-sized-effects', after: '## Putting it together', svg: sized(),
    alt: 'Four cards. Interest rates rise: interest on a 600,000 pound variable loan goes from 30,000 to 42,000 pounds, plus 12,000, and interest cover on 210,000 pounds operating profit falls from 7.0 to 5.0. Recession: bad debts on 2,000,000 pounds of credit sales rise from 0.5 percent to 2 percent, from 10,000 to 40,000 pounds, plus 30,000. Corporation tax rises: 20 percent to 25 percent on 260,000 pounds, profit after tax from 208,000 to 195,000 pounds. The pound falls: a 500,000 dollar import costs 400,000 pounds at 1.25 dollars to the pound and 454,545 pounds at 1.10, plus 54,545.',
    caption: 'Four external influences on finance, each sized with a figure.' },
];
