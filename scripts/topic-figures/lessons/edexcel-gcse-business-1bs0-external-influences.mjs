import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-external-influences';
export const needs = ['Higher legal minimum wage', 'Rising interest rates', 'Inflation', 'Weaker pound', 'Rivals adopt new technology'];
export const figures = [{
  name: '01-responses-by-change', after: '## A toolkit of possible responses',
  svg: compose('Typical responses to external changes', [
    table({ size: 16, head: ['Change', 'Possible responses'], cols: [1.2, 2.2], rows: [
      ['Rivals adopt new technology', 'Adopt it; train staff; compete on service instead'],
      ['New payment methods expected by customers', 'Install card readers or online checkout'],
      ['Higher legal minimum wage', 'Comply; raise prices; improve productivity; reduce hours'],
      ['Stricter product rules', 'Comply; change suppliers or materials; promote higher standards'],
      ['Falling consumer incomes', 'Cheaper ranges; value promotion; cut costs'],
      ['Rising interest rates', 'Repay loans; delay expansion; push for faster payment from customers'],
      ['Inflation', 'Review prices; find cheaper suppliers; reduce waste'],
      ['Weaker pound', 'Switch to UK suppliers; target exports'],
      ['Higher taxes on spending', 'Absorb some of the rise; promote value'],
    ] }),
  ]),
  alt: 'Table of nine external changes and possible business responses, covering new technology, payment methods, minimum wage, product rules, falling incomes, rising interest rates, inflation, a weaker pound and higher taxes on spending.',
  caption: 'Nine external changes and the responses a business might make to each.',
}];
