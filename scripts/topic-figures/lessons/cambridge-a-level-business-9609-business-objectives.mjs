import { make, flow } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-business-objectives');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-mission-to-tactics',
  flow({ title: 'From mission to tactics', perRow: 3,
    steps: [
      { h: 'Mission statement', b: 'Qualitative statement of purpose and values; no figure, no deadline.' },
      { h: 'Aim', b: 'Broad, long-term intention that the objectives serve.' },
      { h: 'Objective', b: 'Specific, measurable goal with a time limit.' },
      { h: 'Strategy', b: 'Long-term plan for reaching an objective.' },
      { h: 'Tactic', b: 'Short-term action that carries out part of a strategy.' },
    ],
    take: 'Tactics change often. Strategy changes if resources or the market shift. Objectives change when the business situation changes. The mission should rarely change.', takeHead: 'What changes at each level' }),
  'A flow from mission statement to aim, objective, strategy and tactic, with a one-line definition of each. Tactics change often, strategy changes if resources or the market shift, objectives change when the situation changes, and the mission should rarely change.',
  'The hierarchy from mission to tactic: the lower the level, the more often it changes.',
  '## From mission to tactics: a worked example');
