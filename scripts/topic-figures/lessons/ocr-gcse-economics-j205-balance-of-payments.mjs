// Figure for OCR GCSE Economics J205, Balance of payments (4.2). The four parts of the current account sorted into credits and debits; no numbers.
import { C, t, grid } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-balance-of-payments';

function parts() {
  const g = grid('Current account: sort each transaction', [
    { head: 'Part', w: 190 },
    { head: 'Credit: money in', w: 330, fill: C.tealLight, edge: C.tealDark },
    { head: 'Debit: money out', w: 330, fill: '#f3d9c8', edge: C.rust },
  ], [
    ['Goods', 'Exports of goods', 'Imports of goods'],
    ['Services', 'Services sold to people and firms abroad', 'Services bought from abroad'],
    ['Primary income', 'Income from work or assets earned abroad by UK residents', 'Income from work or assets paid to people abroad'],
    ['Secondary income', 'Transfers received with nothing in return', 'Transfers paid out with nothing in return, such as overseas aid'],
  ], { size: 17, subtitle: 'Ask two questions: money in or out? Good, service, income or transfer?', rowPad: 18 });
  const y = g.bottom + 14;
  const extra = [
    t(450, y + 22, 'Surplus: credits exceed debits.   Deficit: debits exceed credits.', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }),
    t(450, y + 52, 'Current account balance = sum of the balances on the four parts.', { size: 17, anchor: 'middle', fill: C.muted }),
  ].join('');
  return g.svg(extra, 90);
}

export const figures = [{
  name: '01-four-parts',
  after: '## What the current account records',
  svg: parts(),
  alt: 'Table sorting the four parts of the current account (goods, services, primary income, secondary income) into credits, where money comes in, and debits, where money goes out, with the definitions of surplus and deficit.',
  caption: 'Every current account transaction is a credit or a debit in one of four parts.',
}];
