import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-price';
export const needs = ['Penetration pricing', 'Price skimming', 'Cost-plus pricing', 'Psychological pricing', 'Promotional pricing', 'Competitive pricing', '£2.40', '£4.20'];
export const figures = [{
  name: '01-pricing-strategies', after: '## Pricing strategies: choosing, not just defining',
  svg: compose('Six pricing strategies', [
    table({ head: ['Strategy', 'What it means'], cols: [1, 2.3], rows: [
      ['Penetration pricing', 'A low launch price to win customers and market share quickly'],
      ['Price skimming', 'A high launch price for a new product, lowered over time'],
      ['Competitive pricing', "Setting a price close to rivals' prices"],
      ['Cost-plus pricing', 'Unit cost plus a percentage mark-up'],
      ['Psychological pricing', 'A price just below a round number, such as £4.99'],
      ['Promotional pricing', 'A temporary price cut or deal'],
    ] }),
    callout(['Cost-plus example: unit cost £2.40 with a 75% mark-up. Mark-up = £2.40 × 0.75 = £1.80, so price = £2.40 + £1.80 = £4.20.']),
  ]),
  alt: 'Table of six pricing strategies: penetration, price skimming, competitive, cost-plus, psychological and promotional pricing, each with its meaning. Below it, a cost-plus example: unit cost £2.40 plus a 75% mark-up of £1.80 gives a price of £4.20.',
  caption: 'The six pricing strategies, with a cost-plus calculation: unit cost £2.40 plus a 75% mark-up gives £4.20.',
}];
