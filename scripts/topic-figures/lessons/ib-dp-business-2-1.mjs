// Figures for IB DP Business 2.1 Introduction to human resource management.
// Content is the lesson's own five-step planning sequence and demand/supply definitions; no example numbers.
import { C, t, arrow, fin, box, steps } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-2-1';

function planning() {
  const o = [];
  const s = steps(50, 100, 560, [
    { title: 'Workforce audit', body: 'Record current staff: numbers, skills, ages, contracts and locations.', tone: 'teal' },
    { title: 'Forecast demand for labour', body: 'Use the business plan to estimate how many people, with which skills, will be needed.', tone: 'cream' },
    { title: 'Forecast supply of labour', body: 'Estimate who will stay (after retirements and leavers) and what the outside labour market can supply.', tone: 'blue' },
    { title: 'Identify the gap', body: 'Compare demand with supply, skill by skill.', tone: 'rust' },
    { title: 'Act and review', body: 'Recruit, train, redeploy or reduce staff, then check the plan against what happens.', tone: 'teal' },
  ], { gap: 24 });
  o.push(s.svg);
  const d = box(650, 100, 200, { title: 'Demand for labour', body: 'The staff the business will need, set by its plans and expected output.', tone: 'cream', anchor: 'start', size: 14, tsize: 16 });
  const u = box(650, 100 + d.h + 20, 200, { title: 'Supply of labour', body: 'The staff available: the current workforce and the outside labour market.', tone: 'blue', anchor: 'start', size: 14, tsize: 16 });
  o.push(d.svg, u.svg);
  return fin('Human resource planning in five steps', o, 100 + s.h + 36, [
    'Each internal or external factor changes labour demand, labour supply, or both.',
    'Higher labour mobility can both help recruitment and let rivals poach staff.',
  ]);
}

export const figures = [
  { name: '01-hr-planning-steps', after: '## Human resource planning as a process', svg: planning(),
    alt: 'Five numbered steps of human resource planning: workforce audit, forecast demand for labour, forecast supply of labour, identify the gap skill by skill, and act and review. Side panels define demand for labour as the staff the business will need and supply of labour as the staff available from the current workforce and the outside labour market.',
    caption: 'Human resource planning: audit, forecast demand, forecast supply, find the gap, act and review.' },
];
