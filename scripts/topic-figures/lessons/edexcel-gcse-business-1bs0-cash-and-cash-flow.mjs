import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-cash-and-cash-flow';
export const needs = ['Pebble Cove', '7,800', '2,100', 'Closing balance', 'Opening balance'];
export const figures = [{
  name: '01-forecast-rows', after: '## Part 3: a forecast with credit sales',
  svg: compose('A cash-flow forecast: Pebble Cove Café (£)', [
    table({ head: ['', 'Jul', 'Aug', 'Sep'], cols: [1.6, 1, 1, 1], align: ['start', 'end', 'end', 'end'], rows: [
      ['Inflows', '7,000', '6,500', '9,000'],
      ['Outflows', '7,800', '7,200', '7,400'],
      [{ s: 'Net cash flow', fill: '#dce9e7' }, { s: '−800', bold: true, fill: '#dce9e7' }, { s: '−700', bold: true, fill: '#dce9e7' }, { s: '1,600', bold: true, fill: '#dce9e7' }],
      ['Opening balance', '2,000', '1,200', '500'],
      [{ s: 'Closing balance', fill: '#dce9e7' }, { s: '1,200', bold: true, fill: '#dce9e7' }, { s: '500', bold: true, fill: '#dce9e7' }, { s: '2,100', bold: true, fill: '#dce9e7' }],
    ], zebra: false }),
    callout(['Net cash flow = inflows − outflows. Closing balance = opening balance + net cash flow. Each month\'s closing balance is the next month\'s opening balance.']),
    callout(['Two negative months shrink the balance to £500 in August, close to running out; September recovers.'], { color: 'teal' }),
  ]),
  alt: 'Cash-flow forecast for Pebble Cove Café in pounds. July: inflows 7,000, outflows 7,800, net cash flow minus 800, opening balance 2,000, closing balance 1,200. August: inflows 6,500, outflows 7,200, net minus 700, opening 1,200, closing 500. September: inflows 9,000, outflows 7,400, net 1,600, opening 500, closing 2,100.',
  caption: 'Net cash flow is inflows minus outflows; each closing balance is the next month\'s opening balance.',
}];
