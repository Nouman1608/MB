import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-product';
export const needs = ['Introduction', 'Growth', 'Maturity', 'Decline', 'Awareness, trial', 'Defend share'];
export const figures = [{
  name: '01-life-cycle-phases', after: '## The product life cycle in decision-making',
  svg: compose('The four phases of the product life cycle', [
    table({ head: ['Phase', 'Sales', 'Profit', 'Marketing focus'], cols: [1.1, 1.3, 1.5, 1.6], rows: [
      ['Introduction', 'Low, slowly rising', 'Usually a loss (launch costs)', 'Awareness, trial'],
      ['Growth', 'Rising fast', 'Becomes positive and rises', 'Wider distribution, loyalty'],
      ['Maturity', 'Peak, levelling off', 'Usually highest', 'Defend share, remind, extend'],
      ['Decline', 'Falling', 'Falling', 'Extend or withdraw'],
    ] }),
    callout(['Profit lags behind sales, and the length of each phase varies by product.']),
  ]),
  alt: 'Table of the four product life cycle phases. Introduction: low, slowly rising sales, usually a loss, focus on awareness and trial. Growth: sales rising fast, profit becoming positive, focus on wider distribution and loyalty. Maturity: peak sales levelling off, profit usually highest, focus on defending share. Decline: sales and profit falling, extend or withdraw.',
  caption: 'Sales, profit and marketing focus in each phase of the product life cycle.',
}];
