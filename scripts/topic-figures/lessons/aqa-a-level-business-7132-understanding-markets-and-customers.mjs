// Figures for AQA A-level Business 7132, 3.3.2 Understanding markets and customers (price and income elasticity of demand).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-understanding-markets-and-customers';

function elasticity() {
  const cols = [{ w: 110, bold: true }, { w: 220 }, { w: 150 }, { w: 320 }];
  const tb = table(50, 100, cols, [
    ['Measure', 'Value', 'Meaning', 'Effect'],
    ['PED', 'Above 1 (ignoring sign)', 'Elastic', 'Price rise: revenue falls'],
    ['PED', 'Below 1', 'Inelastic', 'Price rise: revenue rises'],
    ['YED', 'Above 1', 'Luxury', 'Demand rises faster than income'],
    ['YED', 'Between 0 and 1', 'Necessity', 'Demand rises slower than income'],
    ['YED', 'Negative', 'Inferior', 'Demand falls as income rises'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Reading elasticity values', [tb.svg], y, [
    'PED concerns price; YED concerns income. Do not mix them.',
    'Elastic demand: raise the price and revenue falls.',
    'Calculation of elasticity is not required: interpret the value.',
  ]);
}

export const figures = [
  { name: '01-elasticity-values', after: '## Price and income elasticity of demand', svg: elasticity(),
    alt: 'Table of elasticity values. PED above 1 is elastic and a price rise lowers revenue. PED below 1 is inelastic and a price rise raises revenue. YED above 1 is a luxury, between 0 and 1 a necessity, and negative an inferior good.',
    caption: 'How to read price elasticity (PED) and income elasticity (YED) values.' },
];
