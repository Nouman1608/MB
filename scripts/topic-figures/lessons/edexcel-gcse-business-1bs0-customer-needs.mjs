import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-customer-needs';
export const needs = ['Students, tight budgets', 'Complaints, reviews', 'dietary requirements', 'Busy workers, commuters'];
export const figures = [{
  name: '01-need-signals', after: '## Part 1: the four needs, looked at closely',
  svg: compose('Spotting the key customer need in a case', [
    table({ head: ['If the case mentions...', 'The key need is probably...'], cols: [2.4, 1], rows: [
      ['Students, tight budgets, "value", rivals cheaper', 'Price'],
      ['Complaints, reviews, special occasions, durability', 'Quality'],
      ['Different tastes, sizes, dietary requirements', 'Choice'],
      ['Busy workers, commuters, late hours, delivery', 'Convenience'],
    ], firstBold: false }),
    callout(['Better quality, more choice or more convenience usually raise costs, and higher costs push prices up. A business picks the needs its target customers value most.']),
  ]),
  alt: 'Table matching case clues to the key customer need. Students, tight budgets, value and cheaper rivals point to price. Complaints, reviews, special occasions and durability point to quality. Different tastes, sizes and dietary requirements point to choice. Busy workers, commuters, late hours and delivery point to convenience.',
  caption: 'Clues in a case study and the customer need they usually point to.',
}];
