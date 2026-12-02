// Figures for AQA A-level Business 7132, 3.6.1 Setting human resource objectives (soft and hard HRM).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-setting-human-resource-objectives';

function hrm() {
  const cols = [{ w: 160, bold: true }, { w: 320 }, { w: 320 }];
  const tb = table(50, 100, cols, [
    ['', 'Soft HRM', 'Hard HRM'],
    ['View', 'Valuable assets to be developed', 'A resource and a cost to be controlled'],
    ['Style', 'Involvement, development, trust', 'Control, targets, supervision'],
    ['Practices', 'Training, consultation, teamwork, job enrichment', 'Tight targets, PRP, flexible contracts, monitoring'],
    ['Strengths', 'Engagement, loyalty, innovation', 'Accountability, low cost, quick response'],
    ['Weaknesses', 'Costly, slow', 'Low morale, high turnover'],
    ['Suits', 'Skilled, creative, service roles; tight labour markets', 'Routine work; seasonal jobs'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Soft against hard HRM', [tb.svg], y, [
    'Most businesses use a mix of the two.',
    'The choice depends on the type of work, labour market, culture and objectives.',
  ]);
}

export const figures = [
  { name: '01-soft-vs-hard-hrm', after: '## Methods of achieving HR objectives: soft and hard HRM', svg: hrm(),
    alt: 'Table comparing soft and hard HRM. Soft HRM treats staff as valuable assets, uses involvement and development, and suits skilled, creative or service roles. Hard HRM treats staff as a resource and cost, uses control and tight targets, and suits routine work and seasonal jobs.',
    caption: 'Soft HRM compared with hard HRM.' },
];
