import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-business-operations';
export const needs = ['Job production', 'Batch production', 'Flow production', 'Flexibility', 'Cost per unit'];
export const figures = [{
  name: '01-three-processes', after: '## The three production processes',
  svg: compose('Job, batch and flow production compared', [
    table({ size: 16, head: ['', 'Job', 'Batch', 'Flow'], cols: [0.9, 1.3, 1.3, 1.3], rows: [
      ['Volume', 'Very low', 'Medium', 'Very high'],
      ['Product variety', 'Unique', 'A range of standard products', 'One standard product'],
      ['Skill of workers', 'High', 'Medium', 'Low, or machines'],
      ['Cost per unit', 'Highest', 'Middle', 'Lowest'],
      ['Flexibility', 'Highest', 'Middle', 'Lowest'],
      ['Typical price', 'Premium', 'Mid-range', 'Low and competitive'],
      ['Main risk', 'High prices limit sales', 'Idle time when switching between groups', 'Huge investment; a stoppage halts everything'],
    ] }),
  ]),
  alt: 'Table comparing job, batch and flow production. Volume: very low, medium, very high. Variety: unique, a range of standard products, one standard product. Worker skill: high, medium, low or machines. Cost per unit: highest, middle, lowest. Flexibility: highest, middle, lowest. Typical price: premium, mid-range, low and competitive. Main risk: high prices limit sales; idle time when switching; huge investment and a stoppage halts everything.',
  caption: 'Job, batch and flow production compared on volume, variety, skill, cost, flexibility, price and risk.',
}];
