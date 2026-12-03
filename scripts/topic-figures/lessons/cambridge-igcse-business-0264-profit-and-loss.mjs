// Cambridge IGCSE Business 0264, 4.7 Profit and loss: the statement of profit or loss, line by line (definitions as in lesson and notes; no worked numbers).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'cambridge-igcse-business-0264-profit-and-loss';
function fig() {
  const o = [];
  const row = (y, label, how, meaning, fill, edge) => {
    o.push(rect(50, y, 800, 92, fill, edge, 3, 14));
    o.push(t(74, y + 36, label, { size: 22, weight: 700, fill: edge }));
    o.push(t(74, y + 70, meaning, { size: 17 }));
    o.push(t(826, y + 36, how, { size: 18, weight: 700, anchor: 'end' }));
  };
  row(110, 'Revenue', 'price per unit x units sold', 'Money earned from selling goods or services in the period', C.tealLight, C.tealDark);
  row(226, 'Gross profit', 'revenue - cost of sales', 'Profit from trading, before other running costs', C.tealLight, C.tealDark);
  row(342, 'Profit', 'gross profit - expenses', 'What remains after all costs', C.cream, C.olive);
  o.push(arrow(450, 204, 450, 224, { w: 3 }));
  o.push(arrow(450, 320, 450, 340, { w: 3 }));
  o.push(t(470, 220, 'take away cost of sales', { size: 16, fill: C.rust, weight: 600 }));
  o.push(t(470, 336, 'take away expenses', { size: 16, fill: C.rust, weight: 600 }));
  const n = note(50, 470, 800, ['Cost of sales: the cost of the goods sold, such as materials and bought-in stock.', 'Expenses: other running costs, such as wages, rent, advertising and utilities.']);
  o.push(n.svg);
  return svg(900, Math.ceil(470 + n.height + 40), 'The statement of profit or loss', o.join('\n'));
}
export const figures = [
  { name: '01-statement-lines', after: '## The statement of profit or loss', svg: fig(),
    alt: 'Three steps. Revenue is money earned from sales: price per unit times units sold. Take away cost of sales to get gross profit, the profit from trading before other running costs. Take away expenses to get profit, what remains after all costs. Cost of sales is the cost of the goods sold; expenses are wages, rent, advertising and utilities.',
    caption: 'Revenue minus cost of sales gives gross profit; minus expenses gives profit.' },
];
