import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-business-plans';
export const needs = ['Business idea', 'Aims and objectives', 'Target market', 'Cash-flow forecast', 'Sources of finance', 'Location', 'Marketing mix'];
export const figures = [{
  name: '01-plan-sections', after: '## The sections work as a chain',
  svg: compose('Why each section of a business plan is there', [
    table({ head: ['Section', 'Question it answers'], cols: [1.4, 2], rows: [
      ['Business idea', 'What will we sell, and what need does it meet?'],
      ['Aims and objectives', 'What are we trying to achieve, and by when?'],
      ['Target market (market research)', 'Who will buy, and is there evidence of demand?'],
      ['Forecast revenue, cost and profit', 'Will the business make a profit?'],
      ['Cash-flow forecast', 'Will we have enough cash each month?'],
      ['Sources of finance', 'Where will the money come from?'],
      ['Location', 'Where will we operate, and why there?'],
      ['Marketing mix', 'What price, product, promotion and place will we use?'],
    ] }),
  ]),
  alt: 'Table of the eight sections of a business plan and the question each answers: business idea, aims and objectives, target market, forecast revenue cost and profit, cash-flow forecast, sources of finance, location and marketing mix.',
  caption: 'The eight sections of a business plan and the question each one answers.',
}];
