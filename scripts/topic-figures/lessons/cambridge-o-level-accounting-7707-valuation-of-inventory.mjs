// Figure for Cambridge O Level Accounting 7707, Valuation of inventory: lower of cost and NRV, and the effect of an incorrect closing inventory.
import { C } from '../style.mjs';
import { fig, table, note, cards } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-valuation-of-inventory';

export const figures = [
  { name: '01-lower-of-cost-and-nrv', after: '## Cost and net realisable value',
    svg: fig('Valuing inventory', [
      note({ head: 'Lower of cost and net realisable value, item by item', lines: [{ t: 'Cost = purchase price − trade discount + carriage inwards (and similar)', fill: C.tealDark }, { t: 'NRV = expected selling price − costs to repair or complete − costs to sell', fill: C.tealDark }], size: 16, align: 'middle', fill: C.tealLight, edge: C.tealDark, headFill: C.tealDark }),
      cards({ items: [
        { head: 'NRV below cost', lines: ['Use NRV', 'Recognise the loss now (prudence)'], fill: '#f3ddd0', edge: C.rust, bullet: false },
        { head: 'NRV above cost', lines: ['Use cost', 'Do not recognise profit early (realisation)'], fill: C.cream, edge: C.olive, bullet: false },
      ], size: 16 }),
      table({ cols: [250, 330, 240], size: 15, rows: [
        ['Incorrect closing inventory', 'Year of error: gross profit, profit, equity, current assets', 'Next year: gross profit and profit'],
        ['Overvalued by X', 'All overstated by X', 'Understated by X'],
        ['Undervalued by X', 'All understated by X', 'Overstated by X'],
      ] }),
    ]),
    alt: 'Valuing inventory at the lower of cost and net realisable value, item by item. Cost is purchase price minus trade discount plus carriage inwards and similar costs. Net realisable value is expected selling price minus costs to repair or complete and costs to sell. If NRV is below cost, use NRV and recognise the loss now, following prudence. If NRV is above cost, use cost and do not recognise profit early, following realisation. Effect of an incorrect closing inventory: overvalued by X, gross profit, profit, equity and current assets are overstated by X in the year of error and profit is understated by X next year; undervalued by X, they are understated by X in the year of error and overstated by X next year.',
    caption: 'How cost and net realisable value are found, which one to use, and how a wrong closing inventory affects two years.' },
];
