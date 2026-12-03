import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-place';
export const needs = ['Thistle', '£1.80', '£3.70', '15%'];
export const figures = [{
  name: '01-shop-or-online', after: '## Factors in choosing a method',
  svg: compose('Contribution per pack: shop or online?', [
    callout(['Thistle Socks makes a pack for £3. A shop pays £6 for it. Online, it sells the pack for £10, but pays £1.80 postage and a 15% marketplace fee (£1.50).']),
    table({ head: ['Route', 'Working', 'Contribution per pack'], cols: [0.8, 2.6, 1.3], align: ['start', 'start', 'end'], rows: [
      ['Shop', '£6 − £3', { s: '£3.00', bold: true }],
      ['Online', '£10 − £1.50 − £1.80 − £3', { s: '£3.70', bold: true }],
    ] }),
    callout(['Online earns 70p more per pack, but only if enough people find it.'], { color: 'teal' }),
  ]),
  alt: 'Thistle Socks makes a pack for £3. Selling to a shop at £6 gives a contribution of £3.00 per pack. Selling online at £10, less a £1.50 marketplace fee, £1.80 postage and the £3 cost, gives £3.70 per pack. Online earns 70p more per pack, but only if enough people find it.',
  caption: 'Selling to a shop contributes £3.00 a pack; selling online contributes £3.70, but only if enough people find it.',
}];
