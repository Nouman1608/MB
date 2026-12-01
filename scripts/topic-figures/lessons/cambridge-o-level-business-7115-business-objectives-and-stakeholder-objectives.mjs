import { C, compare2 } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-business-objectives-and-stakeholder-objectives';
export const figures = [{
  name: '01-stakeholder-objectives',
  svg: compare2('Who wants what: stakeholder objectives',
    { head: 'Internal stakeholders', fill: C.tealLight, edge: C.tealDark, rows: [
      ['Owners / shareholders', 'Profit, dividends'],
      ['Managers', 'Salary, status, growth'],
      ['Employees', 'Pay, security, conditions']] },
    { head: 'External stakeholders', fill: C.cream, edge: C.olive, rows: [
      ['Customers', 'Quality, low price, service'],
      ['Suppliers', 'Regular orders, prompt payment'],
      ['Lenders', 'Repayment with interest'],
      ['Government', 'Taxes, jobs, legal compliance'],
      ['Local community', 'Jobs, low pollution']] },
    { independent: true }),
  alt: 'Internal stakeholders and their objectives: owners and shareholders want profit and dividends, managers want salary, status and growth, employees want pay, security and conditions. External stakeholders: customers want quality, low price and service, suppliers want regular orders and prompt payment, lenders want repayment with interest, government wants taxes, jobs and legal compliance, the local community wants jobs and low pollution.',
  caption: 'Each stakeholder group wants something different, which is why conflicts arise.',
  after: '## Stakeholders and their objectives',
}];
