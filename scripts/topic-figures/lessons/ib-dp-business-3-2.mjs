// Figures for IB DP Business 3.2 Sources of finance.
// Content is the lesson's own classification (internal/external, term, ownership); no example numbers.
import { C, t, arrow, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-3-2';

function grid() {
  const o = [];
  const r = row(50, 100, [250, 270, 250], [
    { title: 'Internal', body: ['Personal funds', 'Retained profit', 'Sale of assets', 'No outside lender or investor is involved.'], tone: 'teal', size: 15 },
    { title: 'External: long term', body: ['Share capital', 'Loan capital', 'Business angel', 'Crowdfunding', 'Leasing (medium to long)'], tone: 'blue', size: 15 },
    { title: 'External: short term', body: ['Overdraft', 'Trade credit', 'Microfinance (short to medium)'], tone: 'cream', size: 15 },
  ], 15);
  o.push(r.svg);
  const y = 100 + r.h + 24;
  const r2 = row(50, y, [395, 395], [
    { title: 'Debt', body: 'For example loan capital or an overdraft: control is kept, but payments are fixed.', tone: 'rust', size: 15, anchor: 'start' },
    { title: 'Equity', body: 'For example share capital or a business angel: no fixed payments, but ownership and control are shared.', tone: 'teal', size: 15, anchor: 'start' },
  ], 10);
  o.push(r2.svg);
  return fin('Sources of finance: where from and for how long', o, y + r2.h + 30, [
    'Matching principle: finance a long-lived asset with long-term finance.',
    'Finance a temporary cash gap with short-term finance, such as an overdraft.',
    'Follow the case: it may describe a source differently from the usual placement.',
  ]);
}

export const figures = [
  { name: '01-sources-of-finance-grid', after: '## A classification grid', svg: grid(),
    alt: 'Grid of sources of finance. Internal: personal funds, retained profit and sale of assets. External long term: share capital, loan capital, business angel, crowdfunding and leasing. External short term: overdraft, trade credit and microfinance. Debt keeps control but creates fixed payments; equity removes fixed payments but shares control. The matching principle pairs long-lived assets with long-term finance and temporary gaps with short-term finance.',
    caption: 'Sources of finance by origin and term, with the debt versus equity trade-off and the matching principle.' },
];
