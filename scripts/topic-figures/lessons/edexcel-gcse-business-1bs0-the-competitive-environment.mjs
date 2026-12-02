import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-the-competitive-environment';
export const needs = ['Price', 'Quality', 'Location', 'Product range', 'Customer service', 'market share', '900', '5,000', '18%'];
export const figures = [{
  name: '01-five-factors', after: '## Part 1: the five factors and where the evidence comes from',
  svg: compose('Five factors for comparing competitors', [
    table({ head: ['Factor', 'Quick question to ask'], cols: [1, 2.6], rows: [
      ['Price', 'Cheaper or dearer than others? Justified by anything extra?'],
      ['Quality', 'What do reviews and complaints say?'],
      ['Location', 'Easy for target customers to reach? Sells online?'],
      ['Product range', 'Enough choice for target customers?'],
      ['Customer service', 'Helpful, quick, reliable after the sale?'],
    ] }),
    callout(['Market share = business sales ÷ total market sales × 100. A town\'s cafés sell 5,000 coffees a week and one sells 900: 900 ÷ 5,000 × 100 = 18%.']),
  ]),
  alt: 'Table of the five factors for comparing competitors with a question for each: price, quality, location, product range and customer service. Below, a market share example: a café selling 900 of a town\'s 5,000 coffees a week has 900 divided by 5,000 times 100, which is 18 per cent.',
  caption: 'The five competitor factors in the specification, with a market share calculation.',
}];
