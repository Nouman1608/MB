import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-technology-and-business';
export const needs = ['E-commerce', 'Social media', 'Digital communication', 'Payment systems', 'transaction'];
export const figures = [{
  name: '01-effects-grid', after: '## The four technologies, one at a time',
  svg: compose('How technology affects sales, costs and the mix', [
    table({ size: 15, head: ['Technology', 'Sales', 'Costs', 'Marketing mix'], cols: [1, 1.4, 1.7, 1.4], rows: [
      ['E-commerce', 'Wider market; sales 24 hours a day', 'Website, postage, packaging, returns, marketplace fees; maybe lower rent', 'Place (new channel); price (easy comparison)'],
      ['Social media', 'Awareness; customers share posts', 'Staff time; paid adverts', 'Promotion; feedback for product'],
      ['Digital communication', 'Quick replies turn enquiries into orders', 'Less printing, postage and travel', 'Promotion (emails); place (ordering by message)'],
      ['Payment systems', 'Customers without cash can buy; shorter queues', 'Card reader rental; fee per transaction; less cash handling', 'Place (how the customer completes the purchase)'],
    ] }),
  ]),
  alt: 'Grid of four technologies against sales, costs and marketing mix. E-commerce: wider market and 24-hour sales; website, postage, packaging, returns and marketplace fees; place and price. Social media: awareness and shared posts; staff time and paid adverts; promotion and product feedback. Digital communication: quick replies turn enquiries into orders; less printing, postage and travel; promotion and place. Payment systems: customers without cash can buy and queues shorten; reader rental, transaction fees, less cash handling; place.',
  caption: 'E-commerce, social media, digital communication and payment systems: effects on sales, costs and the marketing mix.',
}];
