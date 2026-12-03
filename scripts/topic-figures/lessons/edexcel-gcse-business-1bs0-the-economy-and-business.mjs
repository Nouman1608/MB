import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-the-economy-and-business';
export const needs = ['Unemployment rises', 'Consumer income rises', 'Inflation rises', 'Interest rates rise', 'Pound weakens', 'Pound strengthens', 'Exporters', 'Importers'];
export const figures = [{
  name: '01-effects-at-a-glance', after: '## One change, different effects',
  svg: compose('Economic changes: effects at a glance', [
    table({ size: 15, head: ['Change', 'Typical effect on sales', 'Typical effect on costs', 'Who may gain'], cols: [1, 1.4, 1.4, 1.1], rows: [
      ['Unemployment rises', 'Spending falls, especially on luxuries', 'Recruitment easier; less wage pressure', 'Discount and budget sellers'],
      ['Consumer income rises', 'Spending rises; trading up', 'Wage pressure may rise', 'Luxury and premium sellers'],
      ['Inflation rises', "Customers' spending power may fall", 'Materials, energy and wages rise', 'Businesses able to raise prices without losing customers'],
      ['Interest rates rise', 'Less spending, especially on credit purchases', 'Loan and overdraft costs rise', 'Businesses with savings'],
      ['Taxes on income rise', 'Consumer income and spending fall', '—', 'Few; budget sellers may gain'],
      ['Taxes on profits rise', '—', 'Less profit left for owners and reinvestment', '—'],
      ['Pound weakens', 'Exports cheaper abroad, so sales abroad rise', 'Imports dearer', 'Exporters'],
      ['Pound strengthens', 'Exports dearer abroad', 'Imports cheaper', 'Importers'],
    ] }),
  ]),
  alt: 'Table of eight economic changes with the typical effect on sales, the typical effect on costs and who may gain: rising unemployment, rising consumer income, rising inflation, rising interest rates, rising taxes on income, rising taxes on profits, a weaker pound and a stronger pound.',
  caption: 'Eight economic changes, their typical effect on sales and costs, and who may gain.',
}];
