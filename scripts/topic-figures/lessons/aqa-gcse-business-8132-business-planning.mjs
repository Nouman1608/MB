import { C, tx, rect, card, mk, finish, panel, arrow } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-business-planning';
export const figures = [];
const add = mk(figures);

// 01 Four reasons and the cost formulas
{
  let b = tx(450, 108, 'Four reasons businesses plan', { size: 20, weight: 700, anchor: 'middle' });
  const r = [['1', 'Setting up a new business', 'Test the idea on paper first'], ['2', 'Raising finance', 'Give lenders and investors evidence'], ['3', 'Setting objectives', 'Targets to aim for and measure against'], ['4', 'Organising the functions', 'Operations, human resources, marketing and finance']];
  r.forEach(([n, t, s], i) => { b += card(30 + i * 213, 125, 198, 150, t, s, { ts: 18, bs: 15, align: 'middle', fill: C.tealLight, edge: C.tealDark }); });
  b += tx(450, 322, 'Profit or loss from the plan', { size: 20, weight: 700, anchor: 'middle' });
  const f = [['Revenue', 'price × quantity sold'], ['Total variable costs', 'variable cost per unit × quantity'], ['Total costs', 'fixed costs + total variable costs'], ['Profit (or loss)', 'revenue − total costs']];
  f.forEach(([t, s], i) => { b += card(30 + i * 213, 340, 198, 120, t, s, { ts: 18, bs: 16, align: 'middle', fill: i === 3 ? C.cream : C.panel, edge: i === 3 ? C.olive : C.panelEdge }); });
  add('01-reasons-and-formulas',
    finish('Why plan, and the numbers inside a plan', b, 485, 'Fixed costs are already a total for the period.', 'Do not multiply them by quantity. Write a negative result as a loss.'),
    'Four reasons businesses plan: setting up a new business, raising finance, setting objectives, and organising the functions. Below, the formulas: revenue is price times quantity sold; total variable costs are variable cost per unit times quantity; total costs are fixed costs plus total variable costs; profit or loss is revenue minus total costs.',
    'The specification\'s four reasons for business planning and the four formulas used in the financial forecasts of a plan.',
    '## The four reasons in more depth');
}
