import { C, tx, card, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-the-concept-of-quality';
export const figures = [];
const add = mk(figures);

// 01 TQM against end-of-line inspection, and the listed items sorted
{
  let b = '';
  const cols = [{ w: 220, head: '' }, { w: 310, head: 'Inspection at the end' }, { w: 310, head: 'TQM' }];
  const rows = [['Responsibility', 'Inspectors', 'Everyone'], ['Faults found', 'After production', 'At each stage'], ['Waste', 'Faulty items already made', 'Fewer faults made']];
  const t = table(30, 100, cols, rows, { size: 17 });
  b += t.svg;
  const y2 = 100 + t.h + 36;
  b += tx(450, y2 - 8, 'The seven items in the specification, sorted', { size: 20, weight: 700, anchor: 'middle' });
  b += card(30, y2 + 8, 270, 130, 'Benefits', 'Additional sales; image and reputation; higher price', { ts: 19, bs: 16, align: 'middle', fill: C.tealLight, edge: C.tealDark });
  b += card(315, y2 + 8, 270, 130, 'Costs', 'Inspection costs; staff training; the provision of services', { ts: 19, bs: 16, align: 'middle', fill: C.cream, edge: C.olive });
  b += card(600, y2 + 8, 270, 130, 'Product recalls', 'The cost of failure that spending on quality helps to avoid', { ts: 19, bs: 16, align: 'middle', fill: '#f6e6da', edge: C.rust });
  const ty = y2 + 8 + 130 + 28;
  add('01-tqm-and-costs-benefits',
    finish('Maintaining quality', b, ty, 'Total quality management (TQM):', 'every employee in every department is responsible for quality; get it right first time and keep improving.'),
    'A table comparing inspection at the end with TQM: inspectors against everyone, faults found after production against at each stage, faulty items already made against fewer faults made. Below, the seven items in the specification sorted into benefits (additional sales, image and reputation, higher price), costs (inspection costs, staff training, the provision of services) and product recalls.',
    'Inspection at the end compared with TQM, and the specification\'s costs and benefits of maintaining quality sorted.',
    '## Total quality management (TQM)');
}
