import { C, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-legislation';
export const figures = [];
const add = mk(figures);

// 01 Impact grid
{
  const cols = [{ w: 150, head: 'Law' }, { w: 200, head: 'Cost' }, { w: 230, head: 'Training needs' }, { w: 260, head: 'Failure to comply' }];
  const rows = [
    ['Minimum wage', 'Higher wage bill, knock-on rises for others', 'Little', 'Back pay owed, penalties, bad publicity'],
    ['Equality Act', 'Reasonable adjustments, pay reviews', 'Fair-practice training for managers', 'Employment tribunal claims and compensation'],
    ['Health and safety', 'Equipment, guards, inspections', 'Induction and specialist safety training', 'Orders to stop work, prosecution, fines, compensation'],
    ['Consumer law', 'Quality checks, refunds, repairs', 'Sales staff describe products accurately', 'Legal action, penalties, lost trust'],
  ];
  const t = table(30, 100, cols, rows, { size: 16, fills: [null, null, null, null] });
  const ty = 100 + t.h + 30;
  add('01-impact-grid',
    finish('Employment, safety and consumer law: impact grid', t.svg, ty, 'Assess the impact: cost, training needs and failure to comply.', 'Only brief knowledge of each law is needed.'),
    'A grid of four laws: minimum wage, the Equality Act, health and safety, and consumer law. For each, it shows the cost to the business, the training needs and the consequences of failure to comply.',
    'The impact of four laws on a business: cost, training needs and the consequences of failing to comply.',
    '## A framework for impact');
}
