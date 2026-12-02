import { compose, chain, label } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-risk-and-reward';
export const needs = ['Lack of security', 'financial loss', 'business failure', 'business success', 'independence'];
export const figures = [{
  name: '01-risk-and-reward-chains', after: '## Part 1: the three risks as a chain',
  svg: compose('How risks and rewards link', [
    label('The risks link'),
    chain({ steps: [
      { h: 'Lack of security', b: 'No fixed wage', color: 'rust' },
      { h: 'Financial loss', b: 'A poor period brings a loss', color: 'rust' },
      { h: 'Business failure', b: 'Repeated losses or no cash', color: 'rust' },
    ] }),
    label('The rewards link'),
    chain({ steps: [
      { h: 'Needs met', b: 'The business meets customers\' needs' },
      { h: 'Business success', b: 'Achieving the owner\'s goals' },
      { h: 'Profit and independence', b: 'Profit for the owner, who also enjoys independence' },
    ] }),
  ]),
  alt: 'Two chains. Risks: lack of security (no fixed wage) leads to financial loss in a poor period, which leads to business failure after repeated losses or no cash. Rewards: the business meets customers\' needs, leading to business success, leading to profit for the owner, who also enjoys independence.',
  caption: 'Risks and rewards each follow a chain: lack of security to failure, and meeting needs to profit and independence.',
}];
