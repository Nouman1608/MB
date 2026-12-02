import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-the-sales-process';
export const needs = ['Product knowledge', 'Speed and efficiency', 'Customer engagement', 'feedback', 'Post-sales service', 'Warranties', 'frame size'];
export const figures = [{
  name: '01-five-parts', after: '## Why good customer service matters',
  svg: compose('The five parts of the sales process', [
    table({ head: ['Part', 'Example', 'Benefit to the business'], cols: [1.2, 1.6, 1.8], rows: [
      ['Product knowledge', 'Bike shop staff advising on frame size', 'More sales, fewer returns, trust'],
      ['Speed and efficiency', 'Self-service tills; accurate orders', 'Shorter queues, fewer mistakes, more customers served'],
      ['Customer engagement', 'Greeting by name; personal emails; loyalty schemes', 'Customers feel valued and return'],
      ['Responses to feedback', 'Replying to reviews; changing menus after comments', 'Problems fixed; unhappy customers won back'],
      ['Post-sales service', 'Warranties, repairs, easy returns', 'Confidence to buy; loyalty; extra income from service plans'],
    ] }),
  ]),
  alt: 'Table of the five parts of the sales process with an example and a benefit for each: product knowledge, speed and efficiency, customer engagement, responses to feedback and post-sales service.',
  caption: 'The five parts of the sales process, each with an example and its benefit to the business.',
}];
