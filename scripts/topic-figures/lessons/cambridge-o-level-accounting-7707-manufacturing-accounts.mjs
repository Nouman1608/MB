// Figure for Cambridge O Level Accounting 7707, Manufacturing accounts: the layout in order, from raw materials to cost of sales.
import { C } from '../style.mjs';
import { fig, table, cards } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-manufacturing-accounts';

const res = (s) => ({ t: s, bold: true, fill: C.tealDark });

export const figures = [
  { name: '01-layout-in-order', after: '## The four building blocks',
    svg: fig('Manufacturing account layout', [
      table({ cols: [60, 560, 200], size: 16, boldFirst: false, aligns: ['middle'], rows: [
        ['', 'Calculation', 'Result'],
        ['1', 'Opening raw materials + purchases of raw materials + carriage inwards − closing raw materials', res('Cost of raw materials consumed')],
        ['2', 'Add direct labour', res('Prime cost')],
        ['3', 'Add factory overheads', ''],
        ['4', 'Add opening work in progress; deduct closing work in progress', res('Factory cost of production')],
        ['5', 'Statement of profit or loss: opening finished goods + factory cost of production − closing finished goods', res('Cost of sales')],
        ['6', 'Revenue − cost of sales; then − office and selling expenses', res('Gross profit, then profit for the year')],
      ] }),
      cards({ items: [
        { head: 'Manufacturing account', lines: ['Raw materials and carriage inwards', 'Production workers’ wages', 'Supervisors’ wages, factory power, rent and insurance', 'Depreciation of factory machinery'], fill: C.cream, edge: C.olive },
        { head: 'Statement of profit or loss', lines: ['Office salaries, rent and depreciation', 'Carriage outwards, advertising, sales staff', 'Irrecoverable debts and allowance changes'], fill: C.tealLight, edge: C.tealDark },
      ], size: 15 }),
    ]),
    alt: 'Manufacturing account layout in order. 1: opening raw materials plus purchases of raw materials plus carriage inwards minus closing raw materials gives the cost of raw materials consumed. 2: add direct labour to give prime cost. 3: add factory overheads. 4: add opening work in progress and deduct closing work in progress to give the factory cost of production. 5: in the statement of profit or loss, opening finished goods plus factory cost of production minus closing finished goods gives cost of sales. 6: revenue minus cost of sales gives gross profit, and minus office and selling expenses gives profit for the year. Manufacturing account costs: raw materials and carriage inwards, production workers’ wages, supervisors’ wages, factory power, rent and insurance, and depreciation of factory machinery. Statement of profit or loss costs: office salaries, rent and depreciation; carriage outwards, advertising and sales staff; irrecoverable debts and allowance changes.',
    caption: 'The manufacturing layout step by step, and which costs belong in the manufacturing account or the statement of profit or loss.' },
];
