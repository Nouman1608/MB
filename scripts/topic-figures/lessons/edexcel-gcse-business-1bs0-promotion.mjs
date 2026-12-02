import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-promotion';
export const needs = ['Advertising', 'Sponsorship', 'Product trials', 'Special offers', 'Branding'];
export const figures = [{
  name: '01-five-strategies', after: '## The five promotion strategies',
  svg: compose('Five promotion strategies: strength and weakness', [
    table({ head: ['Strategy', 'Strength', 'Weakness'], cols: [1.05, 1.6, 1.6], rows: [
      ['Advertising', 'Wide reach; medium can match segment', 'Paid for whether or not people buy'],
      ['Sponsorship', 'Links brand with something the segment likes', 'Sales effect hard to measure'],
      ['Product trials', 'Removes the risk of trying something new', 'Cost of free product; some never buy'],
      ['Special offers', 'Urgency; attracts price-sensitive buyers', 'Cuts profit per unit; customers wait for offers'],
      ['Branding', 'Recognition, trust, premium price, loyalty', 'Slow and costly to build; easily damaged'],
    ] }),
  ]),
  alt: 'Table of the five promotion strategies with a strength and a weakness for each. Advertising: wide reach, but paid for whether or not people buy. Sponsorship: links the brand with something the segment likes, but sales effect is hard to measure. Product trials: remove the risk of trying something new, but cost free product. Special offers: urgency, but cut profit per unit. Branding: recognition and trust, but slow and costly to build.',
  caption: 'The five promotion strategies in the specification, each with one strength and one weakness.',
}];
