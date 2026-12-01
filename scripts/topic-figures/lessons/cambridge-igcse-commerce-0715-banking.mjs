// Figure for Cambridge IGCSE Commerce 0715, Banking (5.2.1): the four groups of banking service.
import { C, gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';
export const slug = 'cambridge-igcse-commerce-0715-banking';
function groups() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Accounts', lines: ['Current account', 'Deposit (savings) account'] },
    { head: 'Customer services', lines: ['ATM', 'Night safe', 'Foreign currency', 'Financial advice', 'Telephone banking'] },
    { head: 'Payments', lines: ['Cash; cheque; credit card; debit card; store card; credit transfer; standing order; direct debit; electronic transfer; documentary credit (letter of credit)'] },
    { head: 'Sources of finance', lines: ['Loan', 'Overdraft', 'Mortgage', 'Hire purchase'] },
  ], { bullets: false });
  return finish(o, y, 'Four groups of banking service', ['The syllabus groups banking services into four types.', ['Name the group first, then the service inside it.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-banking-service-groups', after: '## What banking services does the syllabus list? (5.2.1)', svg: groups(),
    alt: 'Four cards showing the groups of banking service. Accounts: current and deposit or savings. Customer services: ATM, night safe, foreign currency, financial advice and telephone banking. Payments: cash, cheque, credit card, debit card, store card, credit transfer, standing order, direct debit, electronic transfer and documentary credit. Sources of finance: loan, overdraft, mortgage and hire purchase.',
    caption: 'The syllabus lists banking services in four groups.' },
];
