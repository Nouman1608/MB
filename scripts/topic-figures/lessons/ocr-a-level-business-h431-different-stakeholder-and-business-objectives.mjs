// Figures for OCR A Level Business H431, Different stakeholder and business objectives: classifying an objective.
import { C, t, fin, table } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-different-stakeholder-and-business-objectives';

function levels() {
  const tb = table(30, 112, [{ w: 140, bold: true }, { w: 150 }, { w: 230 }, { w: 150 }, { w: 170 }], [
    ['Level', 'Who sets it?', 'Scope', 'Time span', 'Resources at stake'],
    ['Aim', 'Owners, board', 'Whole organisation, its purpose', 'Open-ended', 'None directly'],
    ['Corporate objective', 'Board', 'Whole business, measurable', 'Several years', 'Large'],
    ['Strategic objective', 'Senior managers', 'Direction for the business or a major part', 'Medium to long term', 'Large, hard to reverse'],
    ['Tactical objective', 'Middle managers', 'One department or function', 'Months to a year', 'Moderate'],
    ['Operational objective', 'Supervisors, team leaders', 'One team, person or process', 'Days to weeks', 'Small'],
  ], { size: 16 });
  return fin('Classifying an objective: the four tests', [tb.svg], 112 + tb.h + 24, [
    'The same target can sit at different levels in a small and a large business.',
    'State which test you used: the reasoning earns the marks, not the label.',
  ]);
}

export const figures = [
  { name: '01-four-tests', after: '## Classifying an objective you have not seen before', svg: levels(),
    alt: 'Table of the hierarchy of objectives tested by who sets it, scope, time span and resources at stake. Aim: owners and board, whole organisation, open-ended, none directly. Corporate objective: board, whole business and measurable, several years, large. Strategic objective: senior managers, direction for the business or a major part, medium to long term, large and hard to reverse. Tactical objective: middle managers, one department or function, months to a year, moderate. Operational objective: supervisors and team leaders, one team, person or process, days to weeks, small.',
    caption: 'The hierarchy of objectives classified by four tests: who sets it, scope, time span and resources at stake.' },
];
