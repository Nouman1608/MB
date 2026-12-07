// Figure for OCR A Level Business H431, Sources of finance: internal / external against short-term / long-term.
import { matrix2, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-sources-of-finance';

function grid() {
  const m = matrix2(96, ['Short-term', 'Long-term'], ['Internal', 'External'], [
    [
      { body: ['Collecting receivables faster'], tone: 'teal', size: 17 },
      { body: ['Retained profit', 'Sale of assets', "Owner's capital"], tone: 'teal', size: 17 },
    ],
    [
      { body: ['Overdraft', 'Trade credit', 'Factoring'], tone: 'blue', size: 17 },
      { body: ['Bank loan', 'Leasing', 'Share issue', 'Venture capital', 'Debentures'], tone: 'blue', size: 17 },
    ],
  ], { ch: 160, cw: 340, labelW: 120, x0: 40 });
  const y = 96 + m.h + 24;
  return fin('Sources of finance: two ways to classify', [m.svg], y, [
    'Short-term: up to about a year. Long-term: over a year.',
    'Internal sources come from within the business; external sources come from outside.',
    'Government grants are external; their term varies, so they sit outside the grid.',
  ]);
}

export const figures = [
  { name: '01-classify', after: '## Two ways to classify', svg: grid(),
    alt: 'A two by two grid classifying sources of finance. Internal and short-term: collecting receivables faster. Internal and long-term: retained profit, sale of assets and owner\'s capital. External and short-term: overdraft, trade credit and factoring. External and long-term: bank loan, leasing, share issue, venture capital and debentures. Government grants are external and their term varies, so they are not placed in the grid.',
    caption: 'Sources of finance classified as internal or external and short-term or long-term.' },
];
