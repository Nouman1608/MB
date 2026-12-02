// Figures for AQA A-level Business 7132, 3.8.2 Strategic direction (the Ansoff matrix).
import { C, svg, matrix2, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-strategic-direction-markets-and-products';

function ansoff() {
  const m = matrix2(100, ['Existing products', 'New products'], ['Existing markets', 'New markets'], [
    [
      { title: 'Market penetration', body: ['More sales of existing products in existing markets', 'Lowest risk'], tone: 'teal' },
      { title: 'New product development', body: ['New products for existing markets'], tone: 'teal' },
    ],
    [
      { title: 'Market development', body: ['Existing products sold in new markets'], tone: 'teal' },
      { title: 'Diversification', body: ['New products in new markets', 'Highest risk'], tone: 'teal' },
    ],
  ]);
  return fin('The Ansoff matrix', [m.svg], 100 + m.h + 30, [
    'The further the move from the core business, the greater the potential reward',
    'and the lower the chance of success.',
    'A new market for an existing product is market development, not diversification.',
  ]);
}

export const figures = [
  { name: '01-ansoff-matrix', after: '## The Ansoff matrix', svg: ansoff(),
    alt: 'The Ansoff matrix. Existing products in existing markets: market penetration, lowest risk. New products in existing markets: new product development. Existing products in new markets: market development. New products in new markets: diversification, highest risk.',
    caption: 'The Ansoff matrix: four options for strategic direction.' },
];
