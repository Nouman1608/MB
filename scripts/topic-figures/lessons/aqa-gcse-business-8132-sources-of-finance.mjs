import { C, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-sources-of-finance';
export const figures = [];
const add = mk(figures);

// 01 The ten sources by time scale
{
  const cols = [{ w: 230, head: 'Source' }, { w: 160, head: 'Internal or external' }, { w: 450, head: 'What it is' }];
  const data = [
    ['Retained profit', 'Internal', 'Profit kept in the business instead of being paid to the owners'],
    ['Selling unwanted assets', 'Internal', 'Turns things the business no longer needs into cash; a one-off'],
    ['Family and friends', 'External', 'May lend or invest on easy terms, often with little or no interest; amounts usually small'],
    ['New share issue', 'External', 'Selling part-ownership in a company; nothing to repay and no interest'],
    ['Loan', 'External', 'A fixed sum borrowed and repaid with interest over an agreed period'],
    ['Mortgage', 'External', 'A long-term loan secured on property'],
    ['Overdraft', 'External', 'Spending more than the bank balance, up to an agreed limit'],
    ['Trade credit', 'External', 'Buying from a supplier now and paying later'],
    ['Hire purchase', 'External', 'Using an asset now, paying a deposit then instalments; owned after the final payment'],
    ['Government grants', 'External', 'Money given if conditions are met; often not repaid'],
  ];
  const fills = data.map((r) => [C.panel, r[1] === 'Internal' ? C.tealLight : C.panel, C.panel]);
  const t = table(30, 100, cols, data, { size: 16, fills });
  const ty = 100 + t.h + 28;
  add('01-sources-of-finance',
    finish('The named sources of finance', t.svg, ty, 'Match the source to the need.', 'A short-term source should not be used for a long-term purchase.'),
    'A table of the named sources of finance, showing whether each is internal or external and what it is. Retained profit and selling unwanted assets are internal; family and friends, new share issue, loan, mortgage, overdraft, trade credit, hire purchase and government grants are external.',
    'The sources of finance in the specification, whether each is internal or external, and what each one is.',
    '## The sources in more depth');
}
