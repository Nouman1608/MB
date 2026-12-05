import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-analysis';
export const figures = [fig({
  name: '01-research-methods', after: '## Part 1: the four research methods',
  title: 'Four research methods for analysis',
  alt: 'A table comparing observation, interviews, questionnaires and examining documents. For each it gives when it is best, its key advantage and its key disadvantage, for example observation sees what really happens but people act differently when watched.',
  caption: 'The four research methods an analyst uses: when each is best, its key advantage and its key disadvantage.',
}, () => tableBody([170, 200, 245, 245], ['Method', 'Best when', 'Key advantage', 'Key disadvantage'], [
  ['Observation', 'Visible, practical process', 'Sees what really happens', 'People act differently when watched'],
  ['Interviews', 'A few people hold detailed knowledge', 'Follow-up questions possible', 'Slow; few people; not anonymous'],
  ['Questionnaires', 'Many users, several sites or shifts', 'Quick to reach many; can be anonymous', 'Low response; no follow-up; may be misunderstood'],
  ['Examining documents', 'Need exact data items and outputs', 'Shows real data and volumes', 'May be out of date; shows nothing about use'],
]))];
