// Figure for Cambridge IGCSE Accounting 0452, 5.2 Partnerships: the appropriation account and a current account (from the revision notes' worked reminders).
import { Fig, grid } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-partnerships';

function fig() {
  const f = new Fig('Appropriation account and a current account');
  f.add(grid(20, f.y, [{ w: 640 }, { w: 220, align: 'end', bold: true }], [
    ['Appropriation account', ''],
    ['Profit for the year (after interest on partners\' loans)', '48,000'],
    ['Add interest on drawings (in total)', '500'],
    ['', '48,500'],
    ['Less partners\' salaries', '(10,000)'],
    ['Less interest on capital (in total)', '(4,500)'],
    ['Balance of profit shared equally', '34,000'],
    ['Each partner\'s share', '17,000'],
  ], { size: 17, fills: { 7: C.cream } }), 22);
  f.add(grid(20, f.y, [{ w: 250 }, { w: 180, align: 'end', bold: true }, { w: 250 }, { w: 180, align: 'end', bold: true }], [
    ['Current account: debit', '', 'Current account: credit', ''],
    ['Opening balance', '600', 'Salary', '9,000'],
    ['Drawings', '21,500', 'Interest on capital', '2,000'],
    ['Interest on drawings', '210', 'Share of profit', '15,532'],
    ['Balance c/d', '4,222', '', ''],
    ['', '26,532', '', '26,532'],
  ], { size: 16, headFill: C.cream, fills: { 5: '#dce9e7' } }), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-appropriation-and-current', after: '## Capital and current accounts', svg: fig(),
    alt: 'Appropriation account: profit for the year 48,000, add interest on drawings 500 in total, giving 48,500; less partners\' salaries 10,000 and less interest on capital 4,500 in total; the balance of profit of 34,000 is shared equally, 17,000 each. Below, a partner\'s current account. Debit side: opening balance 600, drawings 21,500, interest on drawings 210, balance carried down 4,222, total 26,532. Credit side: salary 9,000, interest on capital 2,000, share of profit 15,532, total 26,532. The closing balance of 4,222 is a credit balance.',
    caption: 'Interest on drawings is added, salaries and interest on capital are deducted, and the balance is shared in the agreed ratio.' },
];
