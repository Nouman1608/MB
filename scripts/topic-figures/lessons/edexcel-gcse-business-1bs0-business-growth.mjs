import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-business-growth';
export const needs = ['Organic', 'External', 'Culture clash', 'merger', 'takeover'];
export const figures = [{
  name: '01-organic-v-external', after: '## Choosing a growth method',
  svg: compose('Organic growth and external growth compared', [
    table({ head: ['', 'Organic', 'External'], cols: [0.8, 1.6, 1.6], rows: [
      ['Speed', 'Slower', 'Faster'],
      ['Risk', 'Lower', 'Higher'],
      ['Cost', 'Spread over time', 'Large sum at once'],
      ['Control', 'Owners keep it', 'May be shared (merger)'],
      ['Gains', 'Builds on existing strengths', 'New products, skills, customers, locations'],
      ['Problems', 'Limited by finance and demand', 'Culture clash, job losses, harder to manage'],
    ] }),
  ]),
  alt: 'Table comparing organic and external growth. Organic: slower, lower risk, cost spread over time, owners keep control, builds on existing strengths, limited by finance and demand. External: faster, higher risk, large sum at once, control may be shared in a merger, brings new products skills customers and locations, but risks culture clash, job losses and being harder to manage.',
  caption: 'Organic growth against external growth: speed, risk, cost, control, gains and problems.',
}];
