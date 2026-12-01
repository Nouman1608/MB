// Edexcel IGCSE Business 4BS1, Financial documents: the shape of the two statements (3.4.1, 3.4.2).
import { C, svg, t, card, text, pill, body, rect } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-financial-documents';

function stack(x, y, rows, col) {
  const o = [];
  rows.forEach(([lab, key], i) => {
    const yy = y + i * 66;
    const fill = key ? '#f2e7b8' : '#dce9e7', edge = key ? C.olive : C.tealDark;
    o.push(rect(x, yy, 400, 52, fill, edge, 3, 12));
    o.push(t(x + 20, yy + 33, lab, { size: 19, weight: key ? 700 : 400 }));
  });
  return o.join('');
}

function shapes() {
  const o = [];
  o.push(t(30, 130, 'Statement of comprehensive income', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(30, 156, 'Revenue, costs and profit over a period', { size: 16, fill: C.muted }));
  o.push(stack(30, 180, [
    ['Sales (revenue)', 0], ['− Cost of sales', 0], ['= Gross profit', 1], ['− Other operating expenses', 0], ['= Operating profit', 1],
  ]));
  o.push(t(470, 130, 'Statement of financial position', { size: 20, weight: 700, fill: C.olive }));
  o.push(t(470, 156, 'Assets, liabilities and finance on one date', { size: 16, fill: C.muted }));
  o.push(stack(470, 180, [
    ['Non-current assets', 0], ['+ Current assets', 0], ['− Current liabilities', 0], ['= Capital employed', 1],
  ]));
  o.push(card(470, 450, 400, 110, 'Capital employed also equals', ['equity + non-current liabilities'], { color: 'sand', size: 18, lh: 26, tsize: 18 }));
  o.push(text(30, 600, ['Each profit figure is what is left after one more layer of cost.'], { size: 17, fill: C.muted }));
  return svg(900, 640, 'The shape of the two financial statements', body(o));
}

export const figures = [
  { name: '01-statement-shapes', after: '## The statement of financial position', svg: shapes(),
    alt: 'Two stacked layouts. Statement of comprehensive income, covering a period: sales (revenue), minus cost of sales, equals gross profit, minus other operating expenses, equals operating profit. Statement of financial position, on one date: non-current assets, plus current assets, minus current liabilities, equals capital employed, which also equals equity plus non-current liabilities. Each profit figure is what is left after one more layer of cost.',
    caption: 'The two statements in 3.4: income over a period, and assets, liabilities and capital employed on one date.' },
];
