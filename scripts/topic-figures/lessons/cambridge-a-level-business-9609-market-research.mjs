import { make, flow } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-market-research');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-research-plan',
  flow({ title: 'A market research plan', perRow: 3,
    steps: [
      { h: '1. Objective' },
      { h: '2. Secondary data first' },
      { h: '3. Primary methods for the gaps' },
      { h: '4. Sample' },
      { h: '5. Analyse, judge reliability, act' },
    ],
    take: 'Quote a figure, manipulate it, then interpret it for the decision.', takeHead: 'Analysing the data' }),
  'A five-step research plan: set the objective, use secondary data first, use primary methods for the gaps, choose the sample, then analyse the data, judge its reliability and act. Data is analysed by quoting a figure, manipulating it and interpreting it for the decision.',
  'Plan research from the objective, using secondary data before primary methods.',
  '## A research plan in five steps');
