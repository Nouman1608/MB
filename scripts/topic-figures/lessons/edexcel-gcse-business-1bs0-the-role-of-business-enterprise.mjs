import { compose, table, chain, label } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-the-role-of-business-enterprise';
export const needs = ['£14', '£3.50', '£10.50', '800 candles', '£8,400', 'Convenience', 'Branding', 'USP'];
export const figures = [{
  name: '01-added-value', after: '## Part 3: adding value',
  svg: compose('Adding value: a candle example', [
    chain({ steps: [
      { h: 'Added value per item', b: 'Selling price − cost of bought-in inputs: £14 − £3.50 = £10.50' },
      { h: 'Total added value', b: 'Added value per item × number sold: £10.50 × 800 candles = £8,400' },
    ] }),
    label('Matching the method to the customers'),
    table({ head: ['Customers in the case', 'Strongest method'], cols: [2, 1], rows: [
      ['Busy, short of time', 'Convenience'],
      ['Buying gifts or status items', 'Branding, design'],
      ['Want something durable or safe', 'Quality'],
      ['Many similar rivals nearby', 'USP'],
    ], firstBold: false }),
  ]),
  alt: 'Added value per item is the selling price minus the cost of bought-in inputs: a candle sold at £14 using £3.50 of wax, wick and jar adds £10.50. At 800 candles a year, total added value is £8,400. A table matches customers to the strongest method: busy customers, convenience; gifts or status items, branding and design; durable or safe, quality; many similar rivals, a unique selling point.',
  caption: 'Added value is selling price minus bought-in inputs; the best way to add it depends on the customers.',
}];
