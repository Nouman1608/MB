import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-the-nature-of-marketing');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-share-and-growth-formulas',
  table({ title: 'Market share and growth: the formulas', head: ['Measure', 'Formula'], widths: [300, 540], size: 17,
    rows: [
      ['Market share', "Firm's sales ÷ market sales × 100"],
      ['Market growth', '(This year − last year) ÷ last year × 100'],
      ['Sales needed for a target share', 'Target share × forecast market size'],
    ],
    take: "A change in share is in percentage points. A change in a firm's sales is in per cent.", takeHead: 'Units' }),
  "A table of three marketing formulas: market share equals the firm's sales divided by market sales times 100; market growth equals this year minus last year divided by last year times 100; and sales needed for a target share equals target share times forecast market size.",
  'Quote a change in share in percentage points and a change in sales in per cent.',
  '## Market share and growth: the harder questions');
