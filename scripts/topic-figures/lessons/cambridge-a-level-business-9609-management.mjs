import { make, flow } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-management');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-four-functions',
  flow({ title: 'The four functions as a cycle', perRow: 4,
    steps: [
      { h: 'Plan', b: 'Set objectives and decide how to reach them.' },
      { h: 'Organise', b: 'Arrange people, tasks and resources.' },
      { h: 'Direct', b: 'Guide, instruct and support staff.' },
      { h: 'Control', b: 'Compare results with plans and correct differences.' },
    ],
    loop: 'Results feed the next plan',
    take: 'For each function you use, write one sentence on what this manager does in the case and one on the effect.', takeHead: 'Apply to the case' }),
  'A cycle of the four management functions: plan, organise, direct and control, with a one-line meaning for each. Results from control feed the next plan.',
  'The four functions form a cycle: control produces the results that feed the next plan.',
  '## The four functions applied to one decision');
