import { compose, chain, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-market-segmentation';
export const needs = ['3,000 households', '8%', '£25', '240', '£6,000'];
export const figures = [{
  name: '01-valuing-a-segment', after: '## Part 3: comparing segments by value',
  svg: compose('Valuing a market segment', [
    chain({ steps: [
      { h: 'Size of segment', b: '3,000 households' },
      { h: 'Interested customers', b: 'People in segment × share interested: 3,000 × 8% = 240 households' },
      { h: 'Segment value', b: 'Interested customers × spend per customer per period: 240 × £25 = £6,000 a month' },
    ] }),
    callout(['Compare the value of segments, not just their size.']),
  ]),
  alt: 'Three steps for valuing a segment. Size: 3,000 households. Interested customers: 3,000 times 8 per cent equals 240 households. Segment value: 240 times £25 equals £6,000 a month. Compare the value of segments, not just their size.',
  caption: 'Valuing a segment: 3,000 households, 8% interested, £25 a month each is worth £6,000 a month.',
}];
