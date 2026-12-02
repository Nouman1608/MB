// Figure for Cambridge O Level Accounting 7707, Capital and revenue expenditure and receipts: the one-question test, checklists and effects of wrong treatment.
import { C } from '../style.mjs';
import { fig, cards, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-capital-and-revenue-expenditure-and-receipts';

export const figures = [
  { name: '01-capital-or-revenue', after: '## The two kinds of expenditure',
    svg: fig('Capital or revenue expenditure?', [
      note({ head: 'One-question test', lines: ['Does it create or improve an asset that benefits more than one period?  Yes: capital.  No, it keeps things running: revenue.'], size: 17, align: 'middle', fill: C.tealLight, edge: C.tealDark, headFill: C.tealDark }),
      cards({ items: [
        { head: 'Capital expenditure', lines: ['Purchase price of a non-current asset', 'Delivery (carriage) on the asset', 'Installation and testing', 'Legal fees on buying property', 'Extensions and improvements'], fill: C.cream, edge: C.olive },
        { head: 'Revenue expenditure', lines: ['Repairs, servicing, cleaning and repainting existing assets', 'Fuel, insurance, licences', 'Wages for normal work', 'Rent, electricity, advertising', 'Goods bought for resale (purchases)'], fill: C.tealLight, edge: C.tealDark },
      ], size: 16 }),
      table({ cols: [420, 200, 200], size: 16, rows: [
        ['Wrong treatment', 'Profit', 'Non-current assets'],
        ['Capital expenditure treated as revenue', 'Understated', 'Understated'],
        ['Revenue expenditure treated as capital', 'Overstated', 'Overstated'],
        ['Revenue receipt treated as capital', 'Understated', 'No effect'],
      ] }),
    ]),
    alt: 'Capital or revenue expenditure. One-question test: does it create or improve an asset that benefits more than one period? If yes it is capital; if it keeps things running it is revenue. Capital expenditure: purchase price of a non-current asset, delivery on the asset, installation and testing, legal fees on buying property, extensions and improvements. Revenue expenditure: repairs, servicing, cleaning and repainting existing assets; fuel, insurance and licences; wages for normal work; rent, electricity and advertising; goods bought for resale. Effects of wrong treatment: capital expenditure treated as revenue understates profit and non-current assets; revenue expenditure treated as capital overstates both; a revenue receipt treated as capital understates profit with no effect on non-current assets.',
    caption: 'The test for capital or revenue expenditure, typical items in each group and what happens to profit and assets when one is misclassified.' },
];
