import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-ethics-the-environment-and-business';
export const needs = ['Pressure group', 'Product', 'Price', 'Promotion', 'Place', 'Bad publicity', 'boycott'];
export const figures = [{
  name: '01-pressure-groups-mix', after: '## Part 4: pressure groups and the marketing mix',
  svg: compose('How a pressure group campaign can change the mix', [
    table({ head: ['Element', 'How a campaign can change it'], cols: [0.8, 2.6], rows: [
      ['Product', 'New ingredients, materials or packaging; a product withdrawn'],
      ['Price', 'Higher costs passed on in prices, or lower profit per unit'],
      ['Promotion', 'Bad publicity to answer; adverts that show the change'],
      ['Place', 'Retailers or venues stop stocking or hosting the business'],
    ] }),
    callout(['The impact depends on how much publicity the group gets, whether customers care, how easily customers can switch, and how costly the change is for the business.']),
  ]),
  alt: 'Table of how a pressure group campaign can change each marketing mix element. Product: new ingredients, materials or packaging, or withdrawal. Price: higher costs passed on, or lower profit per unit. Promotion: bad publicity to answer, and adverts showing the change. Place: retailers or venues stop stocking or hosting the business. The impact depends on publicity, whether customers care, how easily they can switch, and the cost of change.',
  caption: 'A pressure group campaign can change the product, price, promotion or place of a business.',
}];
