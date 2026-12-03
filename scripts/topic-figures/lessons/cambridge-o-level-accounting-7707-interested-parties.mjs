// Figure for Cambridge O Level Accounting 7707, Interested parties: who uses the accounts, which decision they make and what they look at.
import { fig, table } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-interested-parties';

export const figures = [
  { name: '01-party-decision-information', after: '## The key idea: a decision, not just an interest',
    svg: fig('Party, decision, information', [
      table({ cols: [180, 330, 310], size: 15, rows: [
        ['Party', 'Typical decision', 'Most useful information'],
        ['Owners', 'Continue, expand or invest more; how much to withdraw', 'Profit, margins, ROCE, trend over years'],
        ['Managers', 'Control costs, set prices, plan, manage working capital', 'Detailed costs, margins, inventory and receivables days'],
        ['Employees', 'Are jobs secure? Is a pay rise affordable?', 'Profit and its trend, liquidity'],
        ['Banks', 'Lend or extend an overdraft, and on what terms', 'Liquidity ratios, profit, assets as security, existing loans'],
        ['Investors and lenders', 'Buy shares or lend; do returns justify the risk?', 'ROCE, profit, dividends paid, existing debt'],
        ['Suppliers', 'Give credit, and how much', 'Trade payables days, liquidity ratios'],
        ['Customers', 'Will the business keep supplying goods, spares and service?', 'Profit trend, liquidity, continuity'],
        ['Governments and tax authorities', 'How much tax is due; statistics and policy', 'Profit for the year, revenue, wages paid'],
        ['Club members', 'Change subscriptions; is the committee managing funds well?', 'Surplus or deficit, accumulated fund, income from activities'],
        ['Public and environmental bodies', 'Effect on local jobs and the environment', 'Number employed, environmental spending, continuity'],
      ] }),
    ]),
    alt: 'Table of interested parties, the decision each makes and the information they use. Owners: whether to continue, expand or invest more and how much to withdraw; profit, margins, ROCE and trend. Managers: costs, prices, planning and working capital; detailed costs, margins, inventory and receivables days. Employees: job security and pay; profit trend and liquidity. Banks: whether to lend or extend an overdraft; liquidity ratios, profit, assets as security and existing loans. Investors and lenders: whether to buy shares or lend; ROCE, profit, dividends and debt. Suppliers: whether to give credit; trade payables days and liquidity ratios. Customers: whether the business will keep supplying; profit trend, liquidity and continuity. Governments and tax authorities: tax due; profit, revenue and wages paid. Club members: subscriptions and the committee; surplus or deficit and accumulated fund. Public and environmental bodies: local jobs and the environment; number employed and environmental spending.',
    caption: 'Each party that uses accounting information, the decision it makes and the figures it looks at.' },
];
