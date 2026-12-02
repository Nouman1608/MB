import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-managing-quality';
export const needs = ['Quality control', 'Quality assurance', 'Find faults', 'Prevent faults', 'Mystery shoppers'];
export const figures = [{
  name: '01-qc-v-qa', after: '## Quality assurance',
  svg: compose('Quality control and quality assurance compared', [
    table({ size: 16, head: ['', 'Quality control', 'Quality assurance'], cols: [0.8, 1.6, 1.6], rows: [
      ['Aim', 'Find faults', 'Prevent faults'],
      ['When', 'End of process or set stages', 'Every stage, from suppliers onwards'],
      ['Who', 'Inspectors or managers', 'Every worker'],
      ['Waste', 'Faults found after resources are used', 'Fewer faults made, so less waste'],
      ['Set-up cost', 'Lower', 'Higher: training and systems'],
      ['Goods example', 'Testing a sample from each production run', 'Supplier standards and worker self-checks'],
      ['Service example', 'Mystery shoppers; checking a cleaned room', 'Service standards and staff training'],
    ] }),
  ]),
  alt: 'Table comparing quality control and quality assurance. Aim: find faults versus prevent faults. When: end of process or set stages versus every stage from suppliers onwards. Who: inspectors or managers versus every worker. Waste: faults found after resources are used versus fewer faults made. Set-up cost: lower versus higher. Goods example: testing a sample of each run versus supplier standards and worker self-checks. Service example: mystery shoppers versus service standards and staff training.',
  caption: 'Quality control finds faults; quality assurance prevents them at every stage.',
}];
