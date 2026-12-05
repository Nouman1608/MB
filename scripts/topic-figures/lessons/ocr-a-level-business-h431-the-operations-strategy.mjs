// Figure for OCR A Level Business H431, The operations strategy: Westbrook Furniture, Strategy A against Strategy B (expected value).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-the-operations-strategy';

// Printed inputs; every result recomputed and checked.
const A = { inv: 400000, full: 130000, pf: 0.6, part: 50000, pp: 0.4 };
const B = { inv: 150000, full: 60000, pf: 0.8, part: 25000, pp: 0.2 };
const calc = (s) => {
  const ev = s.pf * s.full + s.pp * s.part;
  return { ev, net5: 5 * ev - s.inv, pay: s.inv / ev, best: 5 * s.full - s.inv, worstA: 5 * s.part - s.inv };
};
const a = calc(A), b = calc(B);
if (Math.round(a.ev) !== 98000 || Math.round(b.ev) !== 53000 || Math.round(a.net5) !== 90000 || Math.round(b.net5) !== 115000
  || a.pay.toFixed(1) !== '4.1' || b.pay.toFixed(1) !== '2.8' || a.best !== 250000 || b.best !== 150000 || a.worstA !== -150000) throw new Error('arithmetic check failed');

function compare() {
  const cols = [{ w: 230, bold: true }, { w: 305 }, { w: 305 }];
  const tb = table(30, 100, cols, [
    ['', 'Strategy A: cost leadership', 'Strategy B: quality and flexibility'],
    ['Investment', '£400,000', '£150,000'],
    ['Full success', '£130,000 a year (probability 0.6)', '£60,000 a year (probability 0.8)'],
    ['Partial success', '£50,000 a year (probability 0.4)', '£25,000 a year (probability 0.2)'],
    ['Expected annual benefit', '0.6 × 130,000 + 0.4 × 50,000 = £98,000', '0.8 × 60,000 + 0.2 × 25,000 = £53,000'],
    ['Five-year net', '5 × 98,000 − 400,000 = £90,000', '5 × 53,000 − 150,000 = £115,000'],
    ['Expected payback', '400,000 ÷ 98,000 = 4.1 years', '150,000 ÷ 53,000 = 2.8 years'],
    ['Best case (five years)', '£250,000', '£150,000'],
  ], { size: 16, pad: 9 });
  const y = 100 + tb.h + 26;
  return fin('Westbrook Furniture: two operations strategies compared', [tb.svg], y, [
    'B is preferred on expected value and risk.',
    'A: better best case but a worst case of −£150,000 (partial success).',
  ]);
}

export const figures = [
  { name: '01-compare', after: '### Worked example 1: comparing two strategies using expected value', svg: compare(),
    alt: 'Table comparing two operations strategies for Westbrook Furniture. Strategy A, cost leadership: investment 400,000 pounds, full success 130,000 pounds a year with probability 0.6, partial success 50,000 pounds a year with probability 0.4, expected annual benefit 98,000 pounds, five-year net 90,000 pounds, expected payback 4.1 years, best case 250,000 pounds and worst case minus 150,000 pounds. Strategy B, quality and flexibility: investment 150,000 pounds, full success 60,000 pounds a year with probability 0.8, partial success 25,000 pounds a year with probability 0.2, expected annual benefit 53,000 pounds, five-year net 115,000 pounds, expected payback 2.8 years and best case 150,000 pounds.',
    caption: 'Westbrook Furniture: expected value, five-year net and payback for Strategy A and Strategy B.' },
];
