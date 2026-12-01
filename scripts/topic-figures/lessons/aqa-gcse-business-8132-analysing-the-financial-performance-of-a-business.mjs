import { C, tx, rect, card, mk, finish, panel } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-analysing-the-financial-performance-of-a-business';
export const figures = [];
const add = mk(figures);

// 01 Income statement to margins
{
  let b = '';
  const rows = [
    ['Sales revenue', 'Money from selling goods or services', C.panel, C.panelEdge],
    ['− Cost of sales', 'Stock bought for resale, materials', C.panel, C.panelEdge],
    ['= Gross profit', 'Sales revenue − cost of sales', C.tealLight, C.tealDark],
    ['− Expenses', 'Rent, salaries, marketing, insurance, utilities', C.panel, C.panelEdge],
    ['= Net profit', 'Gross profit − expenses', C.tealLight, C.tealDark],
  ];
  rows.forEach(([t, s, f, e], i) => { const y = 100 + i * 76; b += rect(30, y, 420, 64, f, e) + tx(50, y + 28, t, { size: 19, weight: 700 }) + tx(50, y + 52, s, { size: 15, fill: C.muted }); });
  b += tx(240, 490, 'Income statement: profit over a period', { size: 16, anchor: 'middle', fill: C.muted });
  b += panel(490, 100, 380, 150, C.cream, C.olive) + tx(510, 136, 'Gross profit margin', { size: 20, weight: 700 }) +
    tx(510, 176, '(gross profit ÷ sales revenue) × 100', { size: 18 }) + tx(510, 214, 'Gross profit as a percentage of sales revenue', { size: 16, fill: C.muted });
  b += panel(490, 282, 380, 150, C.cream, C.olive) + tx(510, 318, 'Net profit margin', { size: 20, weight: 700 }) +
    tx(510, 358, '(net profit ÷ sales revenue) × 100', { size: 18 }) + tx(510, 396, 'Net profit as a percentage of sales revenue', { size: 16, fill: C.muted });
  b += tx(680, 462, 'Formulae are not given in the exam: learn them.', { size: 16, anchor: 'middle', fill: C.muted });
  add('01-income-statement-margins',
    finish('From sales revenue to net profit', b, 520, 'Divide by sales revenue for both margins.', 'Net margin is always lower than gross margin, because expenses come out.'),
    'The income statement runs down from sales revenue, minus cost of sales gives gross profit, minus expenses gives net profit. Gross profit margin is gross profit divided by sales revenue times 100. Net profit margin is net profit divided by sales revenue times 100.',
    'The income statement from sales revenue to net profit, with the two margin formulae that both divide by sales revenue.',
    '## The two statements');
}
