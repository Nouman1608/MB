// Figures for AQA A-level Business 7132, 3.3.3 Using the marketing mix (the Boston Matrix).
import { C, svg, matrix2, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-using-the-marketing-mix';

function boston() {
  const m = matrix2(100, ['High relative share', 'Low relative share'], ['High growth', 'Low growth'], [
    [
      { title: 'Star', body: ['Invest'], tone: 'teal' },
      { title: 'Question mark', body: ['Invest or drop'], tone: 'cream' },
    ],
    [
      { title: 'Cash cow', body: ['Milk cash'], tone: 'blue' },
      { title: 'Dog', body: ['Consider dropping'], tone: 'rust' },
    ],
  ], { ch: 120 });
  return fin('The Boston Matrix', [m.svg], 100 + m.h + 30, [
    'Relative market share = firm’s share ÷ share of the largest rival.',
    'Cash from cash cows funds question marks, which become stars, then cash cows.',
    'Limits: only two measures; market definition is a judgement.',
    'Dogs may still help other sales.',
  ]);
}

export const figures = [
  { name: '01-boston-matrix', after: '### Product portfolio analysis and the Boston Matrix', svg: boston(),
    alt: 'The Boston Matrix. High growth and high relative share: star, invest. High growth and low relative share: question mark, invest or drop. Low growth and high relative share: cash cow, milk cash. Low growth and low relative share: dog, consider dropping.',
    caption: 'The Boston Matrix: stars, question marks, cash cows and dogs.' },
];
