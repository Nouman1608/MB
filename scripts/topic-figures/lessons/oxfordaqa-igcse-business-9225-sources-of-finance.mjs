import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-sources-of-finance';
export const figures = [];
const add = mk(figures);

// 01 Cost of a loan
{
  const S = 760 / 38100, X0 = 70;
  let b = tx(450, 100, 'A $30,000 loan at 9% simple interest over 3 years (36 months)', { size: 18, anchor: 'middle', fill: C.muted });
  b += rect(X0, 140, 30000 * S, 80, C.teal, C.ink, 0, 2.5) + tx(X0 + 15000 * S, 178, 'Loan', { size: 20, weight: 700, anchor: 'middle' }) + tx(X0 + 15000 * S, 204, '$30,000', { size: 20, weight: 700, anchor: 'middle' });
  b += rect(X0 + 30000 * S, 140, 8100 * S, 80, '#f6e6da', C.rust, 0, 2.5) + tx(X0 + 30000 * S + 4050 * S, 178, 'Interest', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }) + tx(X0 + 30000 * S + 4050 * S, 204, '$8,100', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(X0 + 38100 * S, 256, 'Total to repay = $30,000 + $8,100 = $38,100', { size: 20, weight: 700, anchor: 'end' });
  // calculation steps
  b += card(30, 290, 395, 110, 'Total interest', '$30,000 x 9% x 3 years = $8,100', { top: 40, ts: 20, bs: 19, align: 'middle', bfill: C.ink, edge: C.rust, tfill: C.rust });
  b += arrow(428, 345, 470, 345, { w: 3.5 });
  b += card(475, 290, 395, 110, 'Monthly repayment', '$38,100 / 36 months = $1,058.33', { top: 40, ts: 20, bs: 19, align: 'middle', bfill: C.ink, edge: C.tealDark, tfill: C.tealDark });
  const ty = 430, tk = 'The business must find this sum each month, so the loan needs steady cash flow.';
  b += takeaway(ty, 'Loans must be repaid with interest even if sales are poor.', tk);
  add('01-loan-cost',
    svg(900, ty + takeH(tk) + 26, 'What a loan really costs', b),
    'A $30,000 loan at 9% simple interest over 3 years. Total interest is $30,000 times 9% times 3, which is $8,100. Total to repay is $30,000 plus $8,100, which is $38,100. Monthly repayment over 36 months is $38,100 divided by 36, which is $1,058.33.',
    'Add the interest to the loan to find the total repaid, then divide by the number of months.',
    '### Loans and mortgages');
}
