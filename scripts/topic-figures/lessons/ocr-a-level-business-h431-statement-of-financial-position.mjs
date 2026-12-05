// Figure for OCR A Level Business H431, Statement of financial position: Alder Engineering plc completed statement.
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-statement-of-financial-position';

// Inputs printed in the lesson and notes; every other figure is computed and checked.
const nca = 640000 - 190000, ca = 215000, cl = 90000, loan = 180000, sc = 150000;
const wc = ca - cl, talcl = nca + wc, na = talcl - loan, re = na - sc, eq = sc + re;
if (nca !== 450000 || wc !== 125000 || talcl !== 575000 || na !== 395000 || re !== 245000 || eq !== na) throw new Error('arithmetic check failed');
const f = (n) => n.toLocaleString('en-GB');
const p = (n) => '(' + f(n) + ')';

function statement() {
  const cols = [{ w: 620 }, { w: 200, align: 'end' }];
  const hi = (s) => ({ s, bold: true, fill: C.cream });
  const rows = [
    ['Alder Engineering plc (invented)', '£'],
    ['Non-current assets (cost £640,000 less depreciation £190,000)', f(nca)],
    ['Current assets', f(ca)],
    ['Current liabilities', p(cl)],
    [{ s: 'Working capital (current assets − current liabilities)', bold: true }, { s: f(wc), bold: true }],
    [{ s: 'Total assets less current liabilities', bold: true }, { s: f(talcl), bold: true }],
    ['Non-current liabilities (loan)', p(loan)],
    [hi('Net assets'), hi(f(na))],
    ['Share capital', f(sc)],
    ['Retained earnings', f(re)],
    [hi("Total shareholders' equity"), hi(f(eq))],
  ];
  const tb = table(40, 100, cols, rows, { size: 16, pad: 8 });
  const y = 100 + tb.h + 26;
  return fin('Statement of financial position: worked layout', [tb.svg], y, [
    'Net assets must equal total shareholders\' equity (the two shaded rows): £395,000.',
    '450,000 + 125,000 = 575,000, then 575,000 − 180,000 = 395,000.',
    'Retained earnings is the balancing figure: 395,000 − 150,000 = 245,000.',
  ]);
}

export const figures = [
  { name: '01-layout', after: '### Worked example 1: completing a statement', svg: statement(),
    alt: 'Statement of financial position for Alder Engineering plc. Non-current assets 450,000. Current assets 215,000. Current liabilities 90,000. Working capital 125,000. Total assets less current liabilities 575,000. Non-current liabilities, a loan, 180,000. Net assets 395,000. Share capital 150,000 plus retained earnings 245,000 gives total shareholders\' equity of 395,000, equal to net assets.',
    caption: 'Alder Engineering plc: net assets equal total shareholders\' equity.' },
];
