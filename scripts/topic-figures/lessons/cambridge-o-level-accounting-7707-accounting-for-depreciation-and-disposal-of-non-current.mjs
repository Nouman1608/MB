// Figure for Cambridge O Level Accounting 7707, Depreciation and disposal: the three methods, which assets suit them and the disposal entries.
import { C } from '../style.mjs';
import { fig, table, note, label } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-accounting-for-depreciation-and-disposal-of-non-current';

export const figures = [
  { name: '01-methods-and-disposal', after: '## The three methods',
    svg: fig('Depreciation methods and disposal', [
      table({ cols: [150, 380, 290], size: 16, rows: [
        ['Method', 'Formula', 'Pattern'],
        ['Straight-line', '(Cost − residual value) ÷ useful life, or cost × %', 'Equal each year'],
        ['Reducing balance', 'Net book value at start of year × %', 'Falls each year'],
        ['Revaluation', 'Opening value + additions − closing value', 'Varies'],
      ] }),
      label('Journal entries for depreciation and disposal'),
      table({ cols: [380, 220, 220], size: 15, boldFirst: false, rows: [
        ['Event', 'Debit', 'Credit'],
        ['Annual depreciation', 'Statement of profit or loss', 'Provision for depreciation'],
        ['Sale: transfer cost', 'Disposal', 'Asset'],
        ['Sale: transfer accumulated depreciation', 'Provision for depreciation', 'Disposal'],
        ['Sale: proceeds', 'Bank or cash', 'Disposal'],
        ['Loss on disposal', 'Statement of profit or loss', 'Disposal'],
        ['Profit on disposal', 'Disposal', 'Statement of profit or loss'],
      ] }),
      note({ lines: [{ t: 'Net book value = Cost − accumulated depreciation', bold: true, fill: C.tealDark }, { t: 'Profit or loss on disposal = Proceeds − net book value', bold: true, fill: C.tealDark }], size: 17, align: 'middle', fill: C.tealLight, edge: C.tealDark }),
    ]),
    alt: 'Depreciation methods. Straight-line: cost minus residual value divided by useful life, or cost times a percentage; equal each year. Reducing balance: net book value at the start of the year times a percentage; falls each year. Revaluation: opening value plus additions minus closing value; varies. Journal entries: annual depreciation debits the statement of profit or loss and credits the provision for depreciation. On a sale, transfer the cost by debiting disposal and crediting the asset; transfer accumulated depreciation by debiting the provision for depreciation and crediting disposal; record proceeds by debiting bank or cash and crediting disposal. A loss on disposal debits the statement of profit or loss and credits disposal; a profit debits disposal and credits the statement of profit or loss. Net book value is cost minus accumulated depreciation; profit or loss on disposal is proceeds minus net book value.',
    caption: 'The three depreciation methods and the journal entries for depreciation and for selling a non-current asset.' },
];
