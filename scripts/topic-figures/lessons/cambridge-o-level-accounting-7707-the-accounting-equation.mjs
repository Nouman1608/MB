// Figure for Cambridge O Level Accounting 7707, The accounting equation: the equation, its parts and how transactions change it.
import { C } from '../style.mjs';
import { fig, note, cards, table } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-the-accounting-equation';

export const figures = [
  { name: '01-equation-and-effects', after: '## 2. The accounting equation',
    svg: fig('The accounting equation', [
      note({ head: 'Assets = Liabilities + Owner’s equity', lines: ['Owner’s equity = Assets − Liabilities.   Liabilities = Assets − Owner’s equity.'], size: 18, align: 'middle', fill: C.tealLight, edge: C.tealDark, headFill: C.tealDark }),
      cards({ items: [
        { head: 'Assets', lines: ['Resources owned that bring benefit', 'Premises, vehicles, inventory, trade receivables, bank, cash'], fill: C.cream, edge: C.olive },
        { head: 'Liabilities', lines: ['Amounts owed to someone other than the owner', 'Trade payables, loans, overdraft'], fill: '#f3ddd0', edge: C.rust },
        { head: 'Owner’s equity', lines: ['The owner’s claim: assets minus liabilities', 'Capital introduced plus profits less drawings'], fill: C.tealLight, edge: C.tealDark },
      ], size: 16 }),
      table({ cols: [340, 160, 160, 160], rows: [
        ['Transaction', 'Assets', 'Liabilities', 'Equity'],
        ['Owner pays money into the business bank', '+', '', '+'],
        ['Buy equipment on credit', '+', '+', ''],
        ['Buy inventory by bank transfer', '+ and −', '', ''],
        ['Receive a bank loan', '+', '+', ''],
        ['Pay a supplier', '−', '−', ''],
        ['Pay an expense', '−', '', '−'],
        ['Owner takes cash for private use', '−', '', '−'],
      ], size: 16, aligns: ['start', 'middle', 'middle', 'middle'] }),
      note({ lines: [{ t: 'Closing equity = Opening equity + Capital introduced + Profit − Drawings', bold: true, fill: C.tealDark }, 'So Profit = Closing equity − Opening equity + Drawings − Capital introduced'], size: 17, align: 'middle' }),
    ]),
    alt: 'The accounting equation: assets equal liabilities plus owner’s equity. Assets are resources owned that bring benefit; liabilities are amounts owed to someone other than the owner; owner’s equity is assets minus liabilities. Effects of transactions: the owner paying money into the bank raises assets and equity; buying equipment on credit raises assets and liabilities; buying inventory by bank transfer raises one asset and lowers another; a bank loan raises assets and liabilities; paying a supplier lowers assets and liabilities; paying an expense lowers assets and equity; the owner taking cash for private use lowers assets and equity. Closing equity equals opening equity plus capital introduced plus profit minus drawings.',
    caption: 'The equation, its three parts, how common transactions change them and the link to equity over a period.' },
];
