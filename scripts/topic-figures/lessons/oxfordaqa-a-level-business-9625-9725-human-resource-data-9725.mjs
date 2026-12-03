import { C, svg } from '../style.mjs';
import { tx, rect, para } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-human-resource-data-9725';
export const figures = [];

{
  let b = '';
  const cards = [
    ['Labour turnover', 'leavers in a year ÷ average total employees × 100', '%'],
    ['Employee retention rate', 'employees at end of period ÷ average employees at start of period × 100', '%'],
    ['Still employed after one year', 'recruits still employed after one year ÷ number recruited × 100', '%'],
    ['Labour productivity', 'output in a period ÷ average employees in the period', 'units per employee'],
    ['Employee costs as % of turnover', 'total employee costs ÷ total revenue × 100', '%'],
    ['Labour costs per unit', 'total labour costs ÷ units produced', '$ per unit'],
    ['Sales per employee', 'total sales revenue ÷ average employees', '$'],
    ['Profit per employee', 'total profit ÷ average employees', '$'],
  ];
  cards.forEach(([name, f, unit], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 30 + col * 430, y = 110 + row * 112;
    b += rect(x, y, 410, 100, { fill: C.panel, edge: C.panelEdge });
    b += tx(x + 16, y + 28, name, { size: 18, weight: 700, fill: C.tealDark });
    b += para(x + 16, y + 52, f, 380, { size: 16 });
    b += tx(x + 394, y + 28, unit, { size: 14, anchor: 'end', fill: C.muted, italic: true });
  });
  b += rect(30, 565, 840, 56, { fill: C.mustard, edge: C.ink });
  b += tx(450, 600, 'Average employees = (start + end) ÷ 2, unless the question gives the average.', { size: 19, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-hr-data-formulas',
    svg: svg(900, 650, 'The eight HR data measures', b),
    alt: 'Eight formula cards. Labour turnover is leavers in a year divided by average total employees times 100. Employee retention rate is employees at end of period divided by average employees at start of period times 100. Still employed after one year is recruits still employed divided by number recruited times 100. Labour productivity is output divided by average employees. Employee costs as a percentage of turnover is total employee costs divided by total revenue times 100. Labour costs per unit is total labour costs divided by units produced. Sales per employee and profit per employee divide total sales revenue or total profit by average employees. A banner says average employees is start plus end divided by 2.',
    caption: 'The HR data formulas from the 9725 appendix, with the unit each answer is given in.',
    after: '## The formulas (9725 Appendix: Formulae and Key data)',
  });
}
