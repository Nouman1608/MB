// Figures for AQA A-level Business 7132, 3.3.2 Segmentation, targeting and positioning (revenue potential: wearable tracker firm).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-segmentation-targeting-positioning';

function segments() {
  const cols = [{ w: 170, bold: true }, { w: 110, align: 'end' }, { w: 120, align: 'end' }, { w: 120, align: 'end' }, { w: 280, align: 'end' }];
  const hl = (s) => ({ s, bold: true, fill: '#dce9e7' });
  const tb = table(50, 100, cols, [
    ['Segment', 'Size', 'Expected buyers', 'Average spend', 'Revenue potential'],
    ['Students', '120,000', '10%', '£60', '120,000 × 0.10 × £60 = £720,000'],
    [hl('Young professionals'), hl('80,000'), hl('15%'), hl('£150'), hl('80,000 × 0.15 × £150 = £1,800,000')],
    ['Retired people', '50,000', '8%', '£120', '50,000 × 0.08 × £120 = £480,000'],
  ], { size: 16, zebra: false });
  const y = 100 + tb.h + 30;
  return fin('Revenue potential of three segments', [tb.svg], y, [
    'Revenue potential = size of segment × proportion expected to buy × average spend.',
    'The largest segment (students) is not the most valuable.',
    'Young professionals give 60% of the £3 million total. These figures are estimates.',
  ]);
}

export const figures = [
  { name: '01-segment-revenue-potential', after: '## Worked example: choosing a target segment', svg: segments(),
    alt: 'Table of revenue potential for three segments of a wearable tracker market. Students: 120,000 people, 10 percent buy, £60 spend, £720,000. Young professionals: 80,000, 15 percent, £150, £1,800,000. Retired people: 50,000, 8 percent, £120, £480,000.',
    caption: 'Revenue potential of three segments: size × proportion expected to buy × average spend.' },
];
