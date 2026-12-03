import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-business-and-globalisation';
export const needs = ['landed cost', 'tariff', 'Corrin', '£4.18', '£69', '£0.28', 'freight'];
export const figures = [{
  name: '01-landed-cost', after: '## Imports: two different effects',
  svg: compose('Buying from overseas: landed cost', [
    callout(['Corrin Glassware can buy a vase abroad for £3.50, with £0.40 freight and an 8% tariff on the £3.50.']),
    table({ head: ['Cost item', 'Amount'], cols: [2.4, 1], align: ['start', 'end'], rows: [
      ['Price of the vase abroad', '£3.50'],
      ['Freight', '£0.40'],
      ['Tariff: 8% of £3.50', '£0.28'],
      [{ s: 'Landed cost', fill: '#dce9e7' }, { s: '£4.18', bold: true, fill: '#dce9e7' }],
    ], zebra: false }),
    callout(['Compare the landed cost, not £3.50, with the UK price.'], { color: 'teal' }),
    callout(['Exporting: a £60 product facing a 15% tariff costs the overseas buyer £60 × 1.15 = £69.']),
  ]),
  alt: 'Landed cost of an imported vase: price abroad £3.50, freight £0.40 and an 8 per cent tariff on £3.50 of £0.28 give a landed cost of £4.18, which should be compared with the UK price. A tariff is passed on to buyers: a £60 product facing a 15 per cent tariff costs the overseas buyer £69.',
  caption: 'Landed cost adds freight and tariff to the overseas price; a tariff also raises the price an overseas buyer pays.',
}];
