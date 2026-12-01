import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-investment-appraisal');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-methods-compared',
  table({ title: 'Payback, ARR and NPV compared', head: ['', 'Payback', 'ARR', 'NPV'], widths: [230, 200, 200, 210], size: 16,
    rows: [
      ['Uses all cash flows', 'No', 'Yes', 'Yes'],
      ['Allows for timing', 'Partly (only to payback)', 'No', 'Yes'],
      ['Easy to calculate and explain', 'Yes', 'Yes', 'Less so'],
      ['Output', 'Time', '%', '$'],
      ['Main limitation', 'Ignores cash after payback', 'Ignores timing', 'Depends on the chosen discount rate'],
    ],
    take: 'All three rely on forecasts that become less reliable further ahead.', takeHead: 'Remember' }),
  'A table comparing payback, ARR and NPV. Payback does not use all cash flows and gives a time; ARR uses all cash flows but ignores timing and gives a percentage; NPV uses all cash flows, allows for timing, gives a dollar value and depends on the chosen discount rate.',
  'Payback, ARR and NPV answer different questions and have different limitations.',
  '## Comparison of methods');
