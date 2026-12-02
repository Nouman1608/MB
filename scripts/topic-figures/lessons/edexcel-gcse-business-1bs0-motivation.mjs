import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-motivation';
export const needs = ['Remuneration', 'Bonus', 'Commission', 'Promotion', 'Fringe benefits', 'Job rotation', 'Job enrichment', 'Autonomy'];
export const figures = [{
  name: '01-motivation-methods', after: '## Financial methods: choosing the right one',
  svg: compose('Motivation methods: suits and drawback', [
    table({ size: 15, head: ['Method', 'Type', 'Suits', 'Drawback'], cols: [1.1, 1, 1.9, 1.9], rows: [
      ['Remuneration', 'Financial', 'Attracting staff in a competitive job market', 'Permanent cost increase'],
      ['Bonus', 'Financial', 'Rewarding targets, individual or team', 'Quality may suffer as staff chase the target'],
      ['Commission', 'Financial', 'Sales staff', 'Unstable pay; pushy selling'],
      ['Promotion', 'Financial', 'Ambitious staff in a growing business', 'Few posts; others disappointed'],
      ['Fringe benefits', 'Financial', 'Retaining staff without raising basic pay', 'Not everyone values the same benefit'],
      ['Job rotation', 'Non-financial', 'Repetitive work; covering absences', 'Tasks stay at the same level; training needed'],
      ['Job enrichment', 'Non-financial', 'Capable staff who feel under-used', 'Training; staff may expect higher pay'],
      ['Autonomy', 'Non-financial', 'Skilled, experienced staff', 'Poor decisions by inexperienced staff'],
    ] }),
    callout(['Rotation = different tasks, same level. Enrichment = a more demanding job.']),
  ]),
  alt: 'Table of eight motivation methods, whether financial or non-financial, who each suits and its drawback. Financial: remuneration, bonus, commission, promotion and fringe benefits. Non-financial: job rotation, job enrichment and autonomy. Rotation means different tasks at the same level; enrichment means a more demanding job.',
  caption: 'Five financial and three non-financial motivation methods, with when each suits and its drawback.',
}];
