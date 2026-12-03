import { figure, row, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-managing-human-population-size-5014-2027';
const pair = (strategy, what, factor, style) => row([
  { title: strategy, body: [what], bsize: 15, tsize: 18 },
  { title: factor, center: true, vcenter: true, style, tsize: 18 },
], { arrows: true, gap: 50, widths: [600, 190] });
export const figures = [{
  name: '01-strategies-and-factors',
  after: '## The five strategies (7.3.1)',
  alt: 'Five strategies for managing human population size, what each does, and the population factor it changes: contraception, population policies and education change birth rate; healthcare changes death rate first and birth rate later; control of migration changes migration.',
  caption: 'Each of the five strategies changes one population factor.',
  svg: figure('Five strategies and the factor each changes', null, [
    label('Strategy and what is done', { size: 17, center: false }),
    pair('(a) Access to contraception', 'Clinics, health workers, free or cheap supplies, information', 'Birth rate', F.teal),
    pair('(b) Population policies', 'Anti-natalist: incentives, campaigns, limits. Pro-natalist: payments, leave, childcare, housing help', 'Birth rate', F.teal),
    pair('(c) Access to education', 'Especially for girls and women', 'Birth rate (and child mortality)', F.teal),
    pair('(d) Access to healthcare', 'Clinics, vaccination, maternal care', 'Death rate first, birth rate later', F.cream),
    pair('(e) Control of migration', 'Visas, permits, quotas, border controls', 'Migration', F.blue),
  ]),
}];
