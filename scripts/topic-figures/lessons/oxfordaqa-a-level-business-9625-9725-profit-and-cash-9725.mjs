import { C, svg } from '../style.mjs';
import { tx, rect, pill, varrow, para } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-profit-and-cash-9725';
export const figures = [];

{
  let b = '';
  const rows = [
    ['Revenue', null, 'The base for every margin: profit ÷ revenue × 100'],
    ['Gross profit', '− cost of sales', 'Gross margin (%) = gross profit ÷ revenue × 100'],
    ['Operating profit', '− operating expenses', 'Operating margin (%) = operating profit ÷ revenue × 100'],
    ['Net profit', '− interest − taxes', 'Net margin (%) = net profit ÷ revenue × 100'],
  ];
  rows.forEach(([name, minus, rule], i) => {
    const y = 115 + i * 112;
    b += pill(40, y, 330, 62, name, { fill: i === 3 ? C.mustard : C.tealLight, edge: C.ink, size: 22, rx: 12 });
    if (minus) {
      b += varrow(205, y - 46, y - 4);
      b += tx(222, y - 18, minus, { size: 16, weight: 600, fill: C.rust });
    }
    b += rect(410, y, 460, 62, { fill: C.panel, edge: C.panelEdge });
    b += tx(430, y + 38, rule, { size: 17 });
  });
  b += rect(30, 540, 840, 80, { fill: C.cream, edge: C.olive });
  b += tx(450, 574, 'Profit is not cash: credit sales, credit purchases, long-life assets,', { size: 18, weight: 700, anchor: 'middle' });
  b += tx(450, 602, 'loans and unsold inventory all create gaps between the two.', { size: 18, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-profit-levels',
    svg: svg(900, 650, 'Revenue to net profit, and why cash differs', b),
    alt: 'A step-by-step chain. Revenue, minus cost of sales, gives gross profit. Gross profit, minus operating expenses, gives operating profit. Operating profit, minus interest and taxes, gives net profit. Each profit divided by revenue and multiplied by 100 gives a margin. A banner notes that profit is not cash.',
    caption: 'Three levels of profit, each with its own margin (profit ÷ revenue × 100), and the reminder that profit is not the same as cash.',
    after: '## Profit and the three levels',
  });
}
