import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-sources-of-business-finance';
export const needs = ['Overdraft', 'Trade credit', 'Personal savings', 'Venture capital', 'Crowd funding', '£11,800', '18%', '£327.78'];
export const figures = [{
  name: '01-matching-sources', after: '## Part 1: six questions for choosing a source',
  svg: compose('Matching a need to a source of finance', [
    table({ head: ['Need', 'Suitable source'], cols: [2, 1.5], rows: [
      ['Temporary cash gap', 'Overdraft'],
      ['Buying stock', 'Trade credit'],
      ['Small start-up costs', 'Personal savings'],
      ['Equipment or a vehicle', 'Loan or retained profit'],
      ['Large growth plan, owner willing to share', 'Venture capital or share capital'],
      ['Testing an idea with an enthusiastic audience', 'Crowd funding'],
    ] }),
    callout(['Loan example: £10,000 borrowed, total repayment £11,800 over 36 months. Interest = £1,800 ÷ £10,000 × 100 = 18%. Monthly payment = £11,800 ÷ 36 = £327.78.']),
  ]),
  alt: 'Table matching needs to sources of finance. Temporary cash gap: overdraft. Buying stock: trade credit. Small start-up costs: personal savings. Equipment or a vehicle: loan or retained profit. Large growth plan with an owner willing to share: venture capital or share capital. Testing an idea: crowd funding. Below, a loan example: £10,000 repaid as £11,800 over 36 months is 18 per cent interest and £327.78 a month.',
  caption: 'Quick matches between a business need and a source of finance, with a loan interest calculation.',
}];
