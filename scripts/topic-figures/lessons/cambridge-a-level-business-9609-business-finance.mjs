import { make, flow } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-business-finance');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-working-capital-cycle',
  flow({ title: 'The working capital cycle', perRow: 4,
    steps: [{ h: 'Cash' }, { h: 'Inventory' }, { h: 'Sales on credit' }, { h: 'Trade receivables' }], loop: 'Receivables are collected as cash: the cycle repeats',
    take: 'Gap (days) = inventory days + production days + customer credit days − supplier credit days. Finance needed ≈ gap × daily costs.', takeHead: 'The funding gap' }),
  'A cycle of four steps: cash is spent on inventory, inventory is sold on credit, the sales become trade receivables, and receivables are collected as cash. The gap in days equals inventory days plus production days plus customer credit days minus supplier credit days, and finance needed is about the gap times daily costs.',
  'Cash goes round the cycle; the longer the gap, the more finance is needed.',
  '## Working capital: the cycle');
