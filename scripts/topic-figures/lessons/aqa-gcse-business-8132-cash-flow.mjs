import { C, tx, rect, card, mk, finish, arrow } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-cash-flow';
export const figures = [];
const add = mk(figures);

// 01 Forecast rows
{
  let b = tx(450, 112, 'Step 1: net cash flow for the month', { size: 19, weight: 700, anchor: 'middle' });
  b += card(30, 130, 230, 100, 'Cash inflows', 'Sum of money coming in', { ts: 20, bs: 16, align: 'middle', fill: C.tealLight, edge: C.tealDark });
  b += tx(285, 190, '−', { size: 40, weight: 700, anchor: 'middle' });
  b += card(310, 130, 230, 100, 'Cash outflows', 'Sum of money going out', { ts: 20, bs: 16, align: 'middle', fill: '#f6e6da', edge: C.rust });
  b += tx(565, 190, '=', { size: 40, weight: 700, anchor: 'middle' });
  b += card(590, 130, 280, 100, 'Net cash flow', 'Inflows − outflows', { ts: 20, bs: 16, align: 'middle', fill: C.cream, edge: C.olive });
  b += tx(450, 282, 'Step 2: the closing balance', { size: 19, weight: 700, anchor: 'middle' });
  b += card(30, 300, 230, 100, 'Opening balance', "Previous month's closing balance", { ts: 20, bs: 16, align: 'middle' });
  b += tx(285, 360, '+', { size: 40, weight: 700, anchor: 'middle' });
  b += card(310, 300, 230, 100, 'Net cash flow', 'From step 1', { ts: 20, bs: 16, align: 'middle', fill: C.cream, edge: C.olive });
  b += tx(565, 360, '=', { size: 40, weight: 700, anchor: 'middle' });
  b += card(590, 300, 280, 100, 'Closing balance', 'Opening balance + net cash flow', { ts: 20, bs: 16, align: 'middle', fill: C.tealLight, edge: C.tealDark });
  b += arrow(730, 404, 730, 438, { w: 3.5 });
  b += tx(870, 462, "This month's closing balance is next month's opening balance", { size: 16, anchor: 'end', fill: C.muted });
  add('01-forecast-rows',
    finish('How a cash flow forecast works', b, 490, 'Ask four questions of a forecast: what, when, why, how serious.', 'Does the closing balance go negative or get dangerously low? In which months, and why?'),
    'Net cash flow is cash inflows minus cash outflows. The closing balance is the opening balance plus net cash flow, and each month\'s closing balance becomes the next month\'s opening balance.',
    'The rows of a cash flow forecast: net cash flow is inflows minus outflows, and the closing balance is the opening balance plus net cash flow.',
    '## Cash flow forecasts');
}
