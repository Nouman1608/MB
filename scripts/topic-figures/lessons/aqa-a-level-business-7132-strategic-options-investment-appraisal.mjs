// Figures for AQA A-level Business 7132, 3.8.3 Strategic options: investment appraisal (formulas and decision rules).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-strategic-options-investment-appraisal';

function methods() {
  const cols = [{ w: 140, bold: true }, { w: 400 }, { w: 260 }];
  const tb = table(50, 100, cols, [
    ['Method', 'Formula', 'Decision rule'],
    ['Payback', 'years before recovery + (amount still to recover ÷ cash flow in the recovery year)', 'Accept if within the target period; shorter is better'],
    ['ARR', '(total inflows − cost) ÷ number of years ÷ cost × 100', 'Accept if above the target or the cost of finance; higher is better'],
    ['Present value', 'cash flow × discount factor', 'Used to build the NPV'],
    ['NPV', 'sum of present values − initial cost', 'Accept if positive; choose the higher NPV between projects'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Three investment appraisal methods', [tb.svg], y, [
    'Discount factor = 1 ÷ (1 + r) to the power n.',
    'Multiply a fraction of a year by 12 to convert it to months.',
    'Subtract the initial cost to get NPV; ARR uses the average annual profit.',
    'Interpret: accept or reject, compare with the criterion, caution on forecasts.',
  ]);
}

export const figures = [
  { name: '01-appraisal-formulas', after: '## The three methods', svg: methods(),
    alt: 'Table of investment appraisal formulas and decision rules. Payback: years before recovery plus the amount still to recover divided by the cash flow in the recovery year. ARR: total inflows minus cost, divided by years, divided by cost, times 100. Present value is cash flow times discount factor. NPV is the sum of present values minus the initial cost; accept if positive.',
    caption: 'Payback, ARR and NPV: formulas and decision rules.' },
];
