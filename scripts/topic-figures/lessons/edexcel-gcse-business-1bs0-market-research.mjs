import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-market-research';
export const needs = ['primary', 'secondary', 'out of date', 'Specific to the business', 'Government reports'];
export const figures = [{
  name: '01-primary-v-secondary', after: '## Part 2: choosing the right method',
  svg: compose('Primary and secondary research compared', [
    table({ head: ['', 'Primary', 'Secondary'], cols: [1.3, 1.6, 1.6], rows: [
      ['Cost', 'Usually higher', 'Often low or free'],
      ['Time', 'Slower', 'Quicker'],
      ['Specific to the business?', 'Yes', 'Often not'],
      ['Up to date?', 'Yes', 'May be out of date'],
      ['Best for', "Opinions about the business's own idea", 'Background facts about the market and population'],
    ] }),
  ]),
  alt: 'Table comparing primary and secondary research. Primary research usually costs more, is slower, is specific to the business, is up to date, and is best for opinions about the business\'s own idea. Secondary research is often low cost or free, quicker, often not specific, may be out of date, and is best for background facts about the market and population.',
  caption: 'Primary research against secondary research: cost, time, relevance, currency and best use.',
}];
