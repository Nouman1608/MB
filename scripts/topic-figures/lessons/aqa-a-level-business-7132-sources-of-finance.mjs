// Figures for AQA A-level Business 7132, 3.5.1 Sources of finance (the sources compared).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-sources-of-finance';

function sources() {
  const cols = [{ w: 150, bold: true }, { w: 120 }, { w: 270 }, { w: 260 }];
  const tb = table(50, 100, cols, [
    ['Source', 'Type', 'For', 'Against'],
    ['Retained profit', 'Internal', 'No interest; no outside control', 'Needs profit; limited amount; opportunity cost'],
    ['Overdraft', 'External, short', 'Flexible; interest on amount used only', 'High interest; can be withdrawn'],
    ['Debt factoring', 'External, short', 'Quick cash from invoices', 'Fee; looks like weakness'],
    ['Bank loan', 'External, long', 'Large sums; fixed repayments; owners keep control', 'Repayments even if profit falls; security; gearing risk'],
    ['Share capital', 'External, long', 'No repayment; no interest', 'Loss of control; dividends expected; takeover risk'],
    ['Venture capital', 'External, long', 'Large sums; expertise', 'Loss of ownership; investor expects exit and high return'],
    ['Crowd funding', 'External', 'No bank; tests demand; publicity', 'Target may fail; time and marketing effort'],
  ], { size: 15 });
  const y = 100 + tb.h + 30;
  return fin('Sources of finance compared', [tb.svg], y, [
    'Short-term need (cash gap): overdraft, debt factoring, trade credit.',
    'Long-term need: loans, shares, retained profit, venture capital.',
    'Match the life of the finance to the life of its use.',
  ]);
}

export const figures = [
  { name: '01-sources-compared', after: '## Choosing between sources: summary table', svg: sources(),
    alt: 'Table of seven sources of finance with type, advantages and disadvantages: retained profit, overdraft, debt factoring, bank loan, share capital, venture capital and crowd funding. Overdraft and debt factoring suit short-term needs; loans, share capital and venture capital suit long-term needs.',
    caption: 'Sources of finance compared: type, for and against.' },
];
