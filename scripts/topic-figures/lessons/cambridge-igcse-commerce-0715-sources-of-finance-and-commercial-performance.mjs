// Figure for Cambridge IGCSE Commerce 0715, Sources of finance (5.4): short-term and long-term sources.
import { C, gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';
export const slug = 'cambridge-igcse-commerce-0715-sources-of-finance-and-commercial-performance';
function sources() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Short-term (under about a year)', lines: ['Trade credit', 'Debt factoring', 'Hire purchase', 'Leasing', 'Sale and leaseback', 'Overdraft', 'Selling assets', 'Owner’s savings', 'Retained profit'] },
    { head: 'Long-term (over about a year)', lines: ['Ordinary shares', 'Preference shares', 'Loans', 'Debentures', 'Venture capital', 'Crowdfunding'] },
  ], { bullets: false });
  return finish(o, y, 'Sources of finance by length of time', ['First test: length of time. Is the need short or long?', ['Then ask how much, cost, control, repayment ability, and risk and security.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-sources-of-finance', after: '## What are the sources of short-term finance?', svg: sources(),
    alt: 'Two cards. Short-term sources, under about a year: trade credit, debt factoring, hire purchase, leasing, sale and leaseback, overdraft, selling assets, owner’s savings and retained profit. Long-term sources, over about a year: ordinary shares, preference shares, loans, debentures, venture capital and crowdfunding.',
    caption: 'Sources of finance are chosen first by how long the money is needed.' },
];
