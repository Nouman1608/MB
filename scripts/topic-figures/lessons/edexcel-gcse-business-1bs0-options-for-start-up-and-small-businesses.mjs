import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-options-for-start-up-and-small-businesses';
export const needs = ['Sole trader', 'Partnership', 'Private limited company', 'Unlimited liability', 'Limited liability'];
export const figures = [{
  name: '01-ownership-compared', after: '## Matching the form of ownership to the owner',
  svg: compose('Three forms of ownership compared', [
    table({ size: 16, head: ['', 'Sole trader', 'Partnership', 'Private limited company'], cols: [0.8, 1.4, 1.4, 1.5], rows: [
      ['Main advantage', 'Full control and all the profit', 'More capital and skills; shared workload', 'Limited liability; capital from chosen shareholders'],
      ['Main disadvantage', 'Unlimited liability; limited capital', 'Unlimited liability; disagreements; shared profit', 'Paperwork; profit and control shared; shares not sold to the public'],
      ['Best suited to', 'Low-risk, small-scale start-ups', "Owners who need a partner's skills or money", 'Start-ups with large borrowing or several investors'],
    ] }),
  ]),
  alt: 'Table comparing sole trader, partnership and private limited company. Sole trader: full control and all the profit; unlimited liability and limited capital; suits low-risk small-scale start-ups. Partnership: more capital and skills; unlimited liability and disagreements; suits owners who need a partner\'s skills or money. Private limited company: limited liability; paperwork and shared profit and control; suits start-ups with large borrowing or several investors.',
  caption: 'Main advantage, main disadvantage and best use of each start-up form of ownership.',
}];
