import { make, cards, C } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-quality-management');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-cost-of-quality',
  cards({ title: 'The four groups of quality cost', cols: 2,
    items: [
      { h: 'Prevention: stopping faults', b: 'Examples: training, design, supplier standards.', fill: C.tealLight },
      { h: 'Appraisal: finding faults', b: 'Examples: inspection, testing.', fill: C.tealLight },
      { h: 'Internal failure: faults found before the customer', b: 'Examples: scrap, rework, downtime.', fill: '#f3e3d6', edge: C.rust },
      { h: 'External failure: faults found by the customer', b: 'Examples: refunds, guarantee repairs, lost customers.', fill: '#f3e3d6', edge: C.rust },
    ],
    take: 'Prevention spending usually saves more in failure costs. External failure is the most damaging because lost future sales are hidden.', takeHead: 'Key argument' }),
  'Four groups of quality cost. Prevention (training, design, supplier standards) and appraisal (inspection, testing) are the costs of stopping and finding faults. Internal failure (scrap, rework, downtime) and external failure (refunds, guarantee repairs, lost customers) are the costs of faults. External failure is the most damaging.',
  'Spending on prevention usually saves more than it costs in failure.',
  '## Why quality matters: the cost of quality');
