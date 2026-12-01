// Figure for OxfordAQA International GCSE Accounting 9215, Sole trader statements (3.4).
// Content is the lesson's own "where each trial balance item goes" table.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-sole-trader-statements';
const W = 900;

function where() {
  const o = [];
  const panelBox = (x, w, head, fill, edge, rows) => {
    o.push(rect(x, 110, w, 40, fill, edge, 3, 10), t(x + w / 2, 137, head, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    let y = 160;
    rows.forEach(([a, b]) => {
      o.push(rect(x, y, w, 62, '#ffffff', C.panelEdge, 2, 10));
      o.push(t(x + 14, y + 26, a, { size: 16, weight: 700 }));
      o.push(t(x + 14, y + 49, b, { size: 14, fill: C.muted }));
      y += 70;
    });
  };
  panelBox(40, 400, 'Income statement', C.cream, C.olive, [
    ['Top: revenue less returns inwards', 'Sales and returns inwards'],
    ['Cost of sales', 'Opening inventory, purchases, carriage inwards'],
    ['Added after gross profit', 'Discount, rent, commission received'],
    ['Expenses', 'Carriage outwards, discount allowed, wages'],
  ]);
  panelBox(460, 400, 'Statement of financial position', C.tealLight, C.tealDark, [
    ['Non-current assets', 'Cost less provision for depreciation'],
    ['Current assets', 'Closing inventory, receivables, bank, cash'],
    ['Current liabilities', 'Trade and other payables, bank overdraft'],
    ['Non-current liabilities, then capital', 'Loans over a year; capital, profit, drawings'],
  ]);
  const n = note(40, 462, 820, [
    'Two pairs cause most errors.',
    'Carriage inwards is a cost of buying goods (cost of sales); carriage outwards is an expense.',
    ['Discount allowed is an expense; discount received is income.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 462 + n.height + 30, 'Where each trial balance item goes', o.join('\n'));
}

export const figures = [
  { name: '01-where-items-go', after: '## Where each trial balance item goes', svg: where(),
    alt: 'Two columns showing where trial balance items go. Income statement: revenue less returns inwards at the top; cost of sales; other income such as discount, rent and commission received after gross profit; and expenses. Statement of financial position: non-current assets, current assets, current liabilities, then non-current liabilities and the capital section. Carriage inwards is in cost of sales, carriage outwards is an expense, discount allowed is an expense and discount received is income.',
    caption: 'Each trial balance item belongs in one place in the income statement or statement of financial position.' },
];
