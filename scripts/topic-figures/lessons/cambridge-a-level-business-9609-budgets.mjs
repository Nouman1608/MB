import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-budgets');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-variance-rules',
  table({ title: 'Favourable or adverse? The variance rules', head: ['Item', 'Actual compared with budget', 'Label'], widths: [200, 400, 240], size: 17,
    rows: [
      ['Revenue', 'Actual above budget', 'Favourable (F): raises profit'],
      ['Revenue', 'Actual below budget', 'Adverse (A): lowers profit'],
      ['Costs', 'Actual below budget', 'Favourable (F): raises profit'],
      ['Costs', 'Actual above budget', 'Adverse (A): lowers profit'],
    ],
    take: 'Profit variance = sum of the revenue and cost variances (F adds, A subtracts). Always label F or A. A higher cost than budget is adverse, never favourable.', takeHead: 'Always' }),
  'A table of variance rules. Revenue above budget or costs below budget are favourable and raise profit. Revenue below budget or costs above budget are adverse and lower profit. The profit variance is the sum of the revenue and cost variances, and every variance must be labelled F or A.',
  'Revenue above budget and costs below budget are favourable; the opposite is adverse.',
  '## Variances: the meaning');
