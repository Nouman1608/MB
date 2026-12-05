import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-evaluation';
export const figures = [fig({
  name: '01-evaluation-elements', after: '## The three qualities of the solution',
  title: 'What to evaluate, and the evidence',
  alt: 'A table of seven elements of an evaluation with the question each answers and the evidence for it: efficiency, ease of use, appropriateness, requirements comparison, limitations, improvements and users\' responses.',
  caption: 'The seven elements of an evaluation, the question each answers and the evidence to use.',
}, () => tableBody([170, 290, 400], ['Element', 'Question it answers', 'Evidence'], [
  ['Efficiency', 'Does it save time and resources?', 'Task times before and after; staff needed; errors; paper and storage used'],
  ['Ease of use', 'Can the intended users operate it easily?', 'Questionnaires; interviews; observation; help requests; training time; input errors'],
  ['Appropriateness', 'Is it the right solution for this organisation and its users?', "Fit with users' skills, working environment, budget and purpose"],
  ['Requirements comparison', 'Does it do what was agreed?', 'Requirements specification checked: met, partly met, not met'],
  ['Limitations', 'What can it not do, or do poorly?', 'Requirements not fully met; user complaints; observed problems'],
  ['Improvements', 'What specific change would fix each limitation?', 'Matched to each limitation'],
  ["Users' responses", 'What do users think of the results of testing?', 'Feedback forms, comments, reported problems'],
], { size: 15 }))];
