import { C, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-stakeholders';
export const figures = [];
const add = mk(figures);

// 01 Objectives and influence by group
{
  const cols = [{ w: 170, head: 'Stakeholder' }, { w: 330, head: 'Main objectives' }, { w: 340, head: 'How they influence the business' }];
  const rows = [
    ['Owners (internal)', 'High dividends, growth, profit', 'Vote, appoint directors, set objectives'],
    ['Employees (internal)', 'Maximising pay, job security, good conditions', 'Productivity, trade unions, industrial action, leaving'],
    ['Customers (external)', 'Quality, fair prices, good service', 'Buying or not, switching, reviews, boycotts'],
    ['Suppliers (external)', 'Regular orders, fair prices, prompt payment', 'Prices, quality, delivery, credit terms'],
    ['Local community (external)', 'Minimising environmental impact, local jobs', 'Planning objections, campaigns, local media'],
  ];
  const fills = [C.tealLight, C.tealLight, C.panel, C.panel, C.panel].map((f) => [f, C.panel, C.panel]);
  const t = table(30, 100, cols, rows, { size: 16, fills });
  const ty = 100 + t.h + 28;
  add('01-objectives-and-influence',
    finish('Stakeholders: objectives and influence', t.svg, ty, 'Conflicts arise because one decision helps some groups and harms others.', 'Internal stakeholders (shaded) are part of the business; external ones are outside it.'),
    'A table of five stakeholder groups with their main objectives and how they influence the business. Owners and employees are internal stakeholders; customers, suppliers and the local community are external.',
    'The five main stakeholder groups, whether each is internal or external, their objectives and how they influence a business.',
    '## How each group exerts influence');
}
