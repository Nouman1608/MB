import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-business-location';
export const needs = ['Market', 'Labour', 'Materials', 'Competitors', 'Busy sites charge high rent'];
export const figures = [{
  name: '01-four-factors', after: '## The four proximity factors in more depth',
  svg: compose('The four proximity factors: pull and cost', [
    table({ head: ['Factor', 'Why it can pull a business close', 'Possible drawback'], cols: [0.9, 2.1, 1.7], rows: [
      ['Market', 'More customers, more sales; easier delivery of perishable or costly-to-move goods', 'Busy sites charge high rent'],
      ['Labour', 'Easier to recruit people with the right skills', 'Competition for staff can push wages up'],
      ['Materials', 'Lower transport costs for heavy, bulky or perishable inputs; less waste', 'Sites near materials may be far from customers'],
      ['Competitors', 'Customers who compare products visit the area; demand already proven', 'Trade is shared; price competition'],
    ] }),
  ]),
  alt: 'Table of four location factors. Market: more customers and easier delivery, but busy sites charge high rent. Labour: easier to recruit people with the right skills, but competition for staff can push wages up. Materials: lower transport costs and less waste, but sites near materials may be far from customers. Competitors: customers who compare products visit the area and demand is proven, but trade is shared and price competition follows.',
  caption: 'The four proximity factors in the specification: why each pulls a business close, and its drawback.',
}];
