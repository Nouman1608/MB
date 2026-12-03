// Figure for Cambridge IGCSE Accounting 0452, 6.4 Interested parties: the parties, their questions and figures (from the revision notes).
import { Fig, grid, foot } from '../cambridge-igcse-accounting-helpers.mjs';

export const slug = 'cambridge-igcse-accounting-0452-interested-parties';

function fig() {
  const f = new Fig('Who uses the figures, and for what');
  f.add(grid(20, f.y, [{ w: 160, bold: true }, { w: 380 }, { w: 320 }], [
    ['Party', 'Question it asks', 'Figures it uses'],
    ['Owners', 'Is my return worth the risk? Expand, carry on or close? How much can I withdraw?', 'Profit for the year, profit margin, ROCE, capital'],
    ['Managers', 'Which prices, costs and inventory levels should change?', 'Gross profit margin, each expense, inventory turnover, receivables days'],
    ['Employees', 'Is my job safe? Can the business afford a pay rise?', 'Profit trend, cash, liquidity'],
    ['Banks', 'Lend or allow an overdraft? Can it repay with interest?', 'Current and acid test ratios, profit before interest, existing loans, assets for security'],
    ['Investors', 'Buy, keep or sell shares?', 'Profit growth, ROCE, dividends'],
    ['Lenders', 'Lend long term? Will interest be paid and the loan repaid?', 'Liquidity, existing borrowing, profit to cover interest, security'],
    ['Suppliers', 'Supply on credit? How much and for how long?', 'Liquidity, trade payables turnover against terms'],
    ['Customers', 'Will it keep supplying, honour guarantees and supply spare parts?', 'Profit and liquidity as signs of survival'],
    ['Governments / tax authorities', 'How much tax is due? Grants? Statistics?', 'Profit for the year, revenue'],
    ['Club members', 'Are subscriptions well spent? Raise them?', 'Surplus or deficit, accumulated fund, receipts and payments'],
  ], { size: 14 }), 8);
  f.add(foot(24, f.y, 850, 'Answer formula: party + decision + figure + reason.', { weight: 700 }), 0);
  return f.out();
}

export const figures = [
  { name: '01-parties-and-figures', after: '## The ten parties and their decisions', svg: fig(),
    alt: 'Table of ten parties, the question each asks and the figures each uses. Owners: is my return worth the risk, expand, carry on or close, how much can I withdraw; profit for the year, profit margin, ROCE, capital. Managers: which prices, costs and inventory levels should change; gross profit margin, each expense, inventory turnover, receivables days. Employees: is my job safe, can the business afford a pay rise; profit trend, cash, liquidity. Banks: lend or allow an overdraft, can it repay with interest; current and acid test ratios, profit before interest, existing loans, assets for security. Investors: buy, keep or sell shares; profit growth, ROCE, dividends. Lenders: lend long term, will interest be paid and the loan repaid; liquidity, existing borrowing, profit to cover interest, security. Suppliers: supply on credit, how much and for how long; liquidity, trade payables turnover against terms. Customers: will it keep supplying, honour guarantees and supply spare parts; profit and liquidity as signs of survival. Governments and tax authorities: how much tax is due, grants, statistics; profit for the year, revenue. Club members: are subscriptions well spent, raise them; surplus or deficit, accumulated fund, receipts and payments. Answer formula: party plus decision plus figure plus reason.',
    caption: 'Each party asks a different question and reads different figures: name the party, the decision, the figure and the reason.' },
];
