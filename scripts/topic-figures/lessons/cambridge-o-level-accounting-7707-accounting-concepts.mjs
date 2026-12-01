// Figure for Cambridge O Level Accounting 7707, Accounting concepts: the ten concepts, what each requires and where it shows up.
import { fig, table } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-accounting-concepts';

const rows = [
  ['Concept', 'What it requires', 'Spot it when you see'],
  ['Business entity', 'The business is a separate unit from its owner', 'Drawings, goods taken for own use'],
  ['Consistency', 'The same methods are used each period', 'A change of depreciation or valuation method'],
  ['Duality', 'Every transaction has two equal effects', 'Double entry, the accounting equation'],
  ['Going concern', 'The business will continue for the foreseeable future', 'Depreciation over useful life'],
  ['Historic cost', 'Assets are recorded at original cost', 'Market value above or below book value'],
  ['Matching / accruals', 'Income and expenses belong to the period they relate to', 'Accruals, prepayments, depreciation'],
  ['Materiality', 'Small items may be treated simply', 'Cheap tools expensed though they last years'],
  ['Money measurement', 'Only items measurable in money are recorded', 'Staff skill, reputation, morale left out'],
  ['Prudence', 'Do not overstate profit or assets; recognise expected losses', 'Allowance for irrecoverable debts'],
  ['Realisation', 'Revenue is recognised when goods or services pass to the customer', 'Orders, deposits, goods sent after the year end'],
];

export const figures = [
  { name: '01-ten-concepts', after: '## The ten concepts in one line each',
    svg: fig('The ten accounting concepts', [table({ cols: [190, 380, 310], rows, size: 16, aligns: [], boldFirst: true })]),
    alt: 'Table of the ten accounting concepts in Cambridge O Level Accounting 7707 with what each requires and where to spot it. Business entity: separate from the owner. Consistency: same methods each period. Duality: two equal effects. Going concern: the business continues. Historic cost: assets at original cost. Matching or accruals: income and expenses in the period they relate to. Materiality: small items treated simply. Money measurement: only items measurable in money. Prudence: do not overstate profit or assets. Realisation: revenue when goods or services pass to the customer.',
    caption: 'The ten concepts, what each one requires and the situations that point to it.' },
];
