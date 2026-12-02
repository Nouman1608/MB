import { figure, row, label, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-fieldwork-investigations-5014-2027';
const st = (n, title, body, style) => ({ title: `${n}. ${title}`, body, tsize: 17, bsize: 15, style });
export const figures = [{
  name: '01-investigation-cycle',
  after: '## The scientific method in the field (5.4.1)',
  alt: 'Ten steps of a fieldwork investigation in two rows: aim, hypothesis, plan, variables, collect with repeats and replicates, then record, analyse, anomalies, conclusion and evaluate.',
  caption: 'The investigation cycle in ten steps, with a one-line reminder for each.',
  svg: figure('The investigation cycle', null, [
    row([
      st(1, 'Aim', 'What you want to find out'),
      st(2, 'Hypothesis', 'A testable prediction linking two variables'),
      st(3, 'Plan', 'Sampling strategy, technique and apparatus'),
      st(4, 'Variables', 'Independent (x-axis), dependent (y-axis), control variables'),
      st(5, 'Collect', 'With repeats and replicates'),
    ], { arrows: true, gap: 26 }),
    label('then'),
    row([
      st(6, 'Record', 'In a table with headings and units'),
      st(7, 'Analyse', 'For example mean, range, density'),
      st(8, 'Anomalies', 'Give a reason, exclude or repeat'),
      st(9, 'Conclusion', 'Answers the aim with data; says if the hypothesis is supported', F.teal),
      st(10, 'Evaluate', 'Last step of the cycle', F.teal),
    ], { arrows: true, gap: 26 }),
    banner({ body: ['A pilot study is a small trial to test and improve the method. A control is a comparison sample without the factor being tested.'], bsize: 16, style: F.cream }),
  ]),
}];
