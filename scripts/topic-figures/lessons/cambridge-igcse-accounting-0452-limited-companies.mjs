// Figure for Cambridge IGCSE Accounting 0452, 5.3 Limited companies: shares against debentures, and two worked reminders (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-limited-companies';

function fig() {
  const f = new Fig('Ordinary shares or debentures');
  f.add(grid(20, f.y, [{ w: 250, bold: true }, { w: 305 }, { w: 305 }], [
    ['', 'Ordinary shares', 'Debentures'],
    ['Holder is', 'an owner', 'a lender'],
    ['Return', 'dividend, varies, may be nil', 'interest, fixed, compulsory'],
    ['Shown in', 'statement of changes in equity', 'statement of profit or loss (finance cost)'],
    ['In the statement of financial position', 'equity', 'non-current liability (current if repayable within a year)'],
    ['Repaid?', 'not while the company trades', 'on the agreed date'],
    ['Voting', 'usually yes', 'no'],
  ], { size: 16 }), 20);
  const a = box(20, f.y, 420, 'Issued, called-up, paid-up', [
    '500,000 shares of 0.40; 0.25 called; calls unpaid on 8,000 shares.',
    'Issued: 500,000 × 0.40 = 200,000',
    'Called-up: 500,000 × 0.25 = 125,000',
    ['Paid-up: 125,000 - 8,000 × 0.25 = 123,000', { weight: 700 }],
  ], { fill: '#dce9e7', edge: C.tealDark });
  const b = box(460, f.y, 420, 'Retained earnings column', [
    'Opening 22,000; profit 35,400; dividends 14,000; transfer to general reserve 6,000.',
    ['22,000 + 35,400 - 14,000 - 6,000 = 37,400 closing retained earnings', { weight: 700 }],
  ], { fill: C.cream, edge: C.olive, headFill: C.olive });
  f.raw(a.svg + b.svg, Math.max(a.h, b.h), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-shares-debentures-capital', after: '## The capital structure', svg: fig(),
    alt: 'Table comparing ordinary shares and debentures. The holder of an ordinary share is an owner; a debenture holder is a lender. The return on shares is a dividend that varies and may be nil; on debentures it is interest, fixed and compulsory. Shares are shown in the statement of changes in equity; debentures in the statement of profit or loss as a finance cost. In the statement of financial position shares are equity; debentures are a non-current liability, current if repayable within a year. Shares are not repaid while the company trades; debentures are repaid on the agreed date. Shares usually carry a vote; debentures do not. Two worked reminders: 500,000 shares of 0.40 with 0.25 called and calls unpaid on 8,000 shares give issued 200,000, called-up 125,000 and paid-up 123,000. Retained earnings: opening 22,000 plus profit 35,400 less dividends 14,000 less transfer to general reserve 6,000 gives 37,400.',
    caption: 'Shares make a holder an owner; debentures make a holder a lender. Issued, called-up and paid-up capital differ.' },
];
