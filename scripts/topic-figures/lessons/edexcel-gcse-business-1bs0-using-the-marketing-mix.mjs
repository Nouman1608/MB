import { compose, chain, row, label } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-using-the-marketing-mix';
export const needs = ['higher unit cost', 'justify the price', 'lower profit per unit', 'high-volume outlets', 'simpler product or packaging'];
const A = ['Product up-market', 'Higher unit cost', 'Higher price', 'Promotion must justify the price', 'Place must match (upmarket outlets)'];
const B = ['Price cut', 'Lower profit per unit', 'Costs must fall', 'Simpler product or packaging', 'Promotion stresses value', 'Place in high-volume outlets'];
export const figures = [{
  name: '01-knock-on-chains', after: '## How each element influences the others',
  svg: compose('Two knock-on chains in the marketing mix', [
    row([
      chain({ dir: 'v', gap: 22, hsize: 17, steps: A.map((h, i) => ({ h, color: 'teal' })) }),
      chain({ dir: 'v', gap: 22, hsize: 17, steps: B.map((h, i) => ({ h, color: 'teal' })) }),
    ], [1, 1], 40),
  ]),
  alt: 'Two chains. Product up-market leads to higher unit cost, then higher price, then promotion must justify the price, then place must match with upmarket outlets. Price cut leads to lower profit per unit, then costs must fall, then simpler product or packaging, then promotion stresses value, then place in high-volume outlets.',
  caption: 'A change to one element knocks on to the others: trace at least two steps.',
}];
