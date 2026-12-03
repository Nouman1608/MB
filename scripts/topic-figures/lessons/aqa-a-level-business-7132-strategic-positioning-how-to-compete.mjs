// Figures for AQA A-level Business 7132, 3.8.4 Strategic positioning (Porter's generic strategies).
import { C, svg, matrix2, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-strategic-positioning-how-to-compete';

function porter() {
  const m = matrix2(100, ['Lower cost', 'Uniqueness'], ['Broad market', 'Narrow segment'], [
    [
      { title: 'Cost leadership', body: ['Lowest-cost producer in the industry', 'Low margin, high volume'], tone: 'teal' },
      { title: 'Differentiation', body: ['Something customers value as unique, supporting a premium price', 'High margin, lower volume'], tone: 'teal' },
    ],
    [
      { title: 'Cost focus', body: ['A narrow segment, competing on cost'], tone: 'teal' },
      { title: 'Differentiation focus', body: ['A narrow segment, competing on uniqueness'], tone: 'teal' },
    ],
  ]);
  return fin('Porter’s generic strategies', [m.svg], 100 + m.h + 30, [
    'Stuck in the middle: neither lowest cost nor clearly different.',
    'It earns low margin and low volume.',
    'Low cost is not the same as low price.',
    'Focus is about a narrow target, not about being a small firm.',
  ]);
}

export const figures = [
  { name: '01-porter-generic-strategies', after: '## Porter\'s generic strategies', svg: porter(),
    alt: 'Porter’s generic strategies as a grid. Broad market: cost leadership (lower cost) and differentiation (uniqueness). Narrow segment: cost focus and differentiation focus.',
    caption: 'Porter’s generic strategies: cost leadership, differentiation and focus.' },
];
