import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-operations-strategy');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-cpa-rules',
  table({ title: 'Critical path analysis: the calculation rules', head: ['Calculation', 'Rule'], widths: [260, 580], size: 17,
    rows: [
      ['Earliest start time (EST) of a node', 'Largest of (EST at start + duration) over the arrows entering it'],
      ['Latest finish time (LFT) of a node', 'Smallest of (LFT at end − duration) over the arrows leaving it'],
      ['Critical path', 'Activities with zero total float; its length is the minimum duration'],
      ['Total float', 'LFT at end − EST at start − duration'],
      ['Free float', 'EST at end − EST at start − duration'],
    ],
    take: 'Total float is the delay possible without delaying the project. Free float is the delay possible without delaying the next activity. A dummy activity is a dotted, zero-duration arrow that shows a dependency only.', takeHead: 'Reading the float' }),
  'A table of critical path analysis rules: earliest start time is the largest of start plus duration over arrows entering a node, latest finish time is the smallest of end minus duration over arrows leaving it, the critical path has zero total float, and total float and free float formulas.',
  'Forward pass takes the largest value, backward pass the smallest; critical activities have zero total float.',
  '## 9.3.5 Operations planning: a fuller CPA example');
