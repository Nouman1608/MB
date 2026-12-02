// Figures for AQA A-level Business 7132, 3.6.2 Analysing HR performance (Fairlight Stores, Year 1 and Year 2).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-analysing-human-resource-performance';

function measures() {
  const cols = [{ w: 190, bold: true }, { w: 230 }, { w: 190 }, { w: 190 }];
  const tb = table(50, 100, cols, [
    ['Measure', 'Formula', 'Year 1', 'Year 2'],
    ['Labour turnover', 'leavers ÷ average employees × 100', '46 ÷ 200 = 23%', '31 ÷ 208 = 14.9%'],
    ['Labour productivity', 'output ÷ employees', '480,000 ÷ 200 = 2,400', '520,000 ÷ 208 = 2,500'],
    ['Employee costs as % of turnover', 'employee costs ÷ turnover × 100', '£4.8m ÷ £24m = 20%', '£5.2m ÷ £28.6m = 18.2%'],
    ['Labour cost per unit', 'total labour cost ÷ output', '£4.8m ÷ 480,000 = £10.00', '£5.2m ÷ 520,000 = £10.00'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Four HR measures, two years', [tb.svg], y, [
    'Reading: turnover and productivity improved, but pay per employee rose 4.2% too.',
    'So labour cost per unit did not fall: it is £10.00 in both years.',
    'Employee costs fell as a share of turnover because revenue grew faster than costs.',
  ]);
}

export const figures = [
  { name: '01-hr-measures', after: '## Worked example: Fairlight Stores', svg: measures(),
    alt: 'Table of four HR measures for Year 1 and Year 2. Labour turnover fell from 23 percent to 14.9 percent. Labour productivity rose from 2,400 to 2,500 units per employee. Employee costs as a percentage of turnover fell from 20 percent to 18.2 percent. Labour cost per unit stayed at £10.00.',
    caption: 'HR measures for Year 1 and Year 2: formula and substitution.' },
];
