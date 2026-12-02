import { C, tx, mk, finish, table, card } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-setting-business-aims-and-objectives';
export const figures = [];
const add = mk(figures);

// 01 Typical objectives by stage
{
  let b = '';
  const cols = [{ w: 280, head: 'Start-up' }, { w: 280, head: 'Growing' }, { w: 280, head: 'Large and established' }];
  const rows = [
    ['Survival', 'Growth', 'Becoming the dominant business'],
    ['', 'Market share', 'International expansion'],
    ['', '', 'Increasing shareholder value'],
    ['', '', 'Ethical and environmental considerations'],
  ];
  const t = table(30, 100, cols, rows, { size: 17, firstBold: false, fills: [] });
  b += t.svg;
  const y2 = 100 + t.h + 30;
  b += card(30, y2, 410, 100, 'Aim', 'A long-term goal that sets the general direction', { ts: 18, bs: 15, align: 'middle', fill: C.tealLight, edge: C.tealDark });
  b += card(460, y2, 410, 100, 'Objective', 'A specific, measurable target that helps achieve an aim', { ts: 18, bs: 15, align: 'middle', fill: C.tealLight, edge: C.tealDark });
  const ty = y2 + 100 + 28;
  add('01-objectives-by-stage',
    finish('Typical objectives as a business grows', b, ty, 'Objectives can conflict, so businesses must prioritise.', 'For example, lower prices win market share but cut profit per sale.'),
    'Typical objectives by stage. Start-up: survival. Growing: growth, then market share. Large and established: becoming the dominant business, international expansion, increasing shareholder value, ethical and environmental considerations. An aim is a long-term goal; an objective is a specific, measurable target.',
    'Typical objectives for start-up, growing and large established businesses, with the difference between an aim and an objective.',
    '## Explaining why objectives change');
}
