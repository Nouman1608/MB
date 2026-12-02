import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-effective-training-and-development';
export const needs = ['Formal', 'Informal', 'Self-learning', 'Performance reviews', 'Targets'];
export const figures = [{
  name: '01-training-methods', after: '## Choosing a training method',
  svg: compose('Training and development methods compared', [
    table({ head: ['Method', 'Main strength', 'Main weakness'], cols: [1.1, 1.6, 1.8], rows: [
      ['Formal', 'Consistent; recognised qualification', 'Fees; staff away from work'],
      ['Informal', 'Cheap; learned on the real job', 'Depends on the trainer; bad habits passed on'],
      ['Self-learning', 'Low cost; own pace', 'Needs self-discipline; hard to check'],
      ['Ongoing for all', 'Everyone stays up to date', 'Continuing cost and time'],
      ['Targets', 'Clear expectations; direction', 'Unrealistic targets cause stress'],
      ['Performance reviews', 'Feedback; finds skill gaps', "Managers' time; can feel critical"],
    ] }),
  ]),
  alt: 'Table of six training and development methods with a strength and a weakness. Formal: consistent and gives a recognised qualification, but costs fees and takes staff away from work. Informal: cheap and learned on the job, but depends on the trainer. Self-learning: low cost and own pace, but needs self-discipline. Ongoing for all: everyone stays up to date, but costs time. Targets: clear expectations, but unrealistic ones cause stress. Performance reviews: feedback, but take managers\' time.',
  caption: 'Six training and development methods, each with its main strength and weakness.',
}];
