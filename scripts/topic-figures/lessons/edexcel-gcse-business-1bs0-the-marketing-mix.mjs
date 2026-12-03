import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-the-marketing-mix';
export const needs = ['gives an unknown business a reason to be chosen', 'creates awareness', 'signals quality', 'convenience businesses lean on place'];
export const figures = [{
  name: '01-four-elements-start-up', after: '## Why each element matters to a start-up',
  svg: compose('Why each element matters at start-up', [
    table({ head: ['Element', 'Why it matters to a new business'], cols: [1, 3], rows: [
      ['Product', 'Gives an unknown business a reason to be chosen; must meet a real need'],
      ['Price', 'Must cover costs and still attract first customers; also signals quality'],
      ['Promotion', 'Creates awareness; without it a new business is invisible'],
      ['Place', 'Makes buying easy; a poor place loses sales to more convenient rivals'],
    ] }),
    callout(['Which matters most depends on the business: convenience businesses lean on place; crowded markets lean on product and promotion.']),
  ]),
  alt: 'Table of the four marketing mix elements and why each matters at start-up. Product gives an unknown business a reason to be chosen. Price must cover costs and attract first customers, and also signals quality. Promotion creates awareness. Place makes buying easy. Which matters most depends on the business.',
  caption: 'Why product, price, promotion and place each matter to a start-up.',
}];
