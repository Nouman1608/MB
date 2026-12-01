// Figure for OxfordAQA International GCSE Accounting 9215, The effect of errors on profit calculations (3.2).
// Content is the lesson's own three-group table.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-the-effect-of-errors-on-profit-calculations';
const W = 900;

function groups() {
  const o = [];
  const rows = [
    ['Trading items', ['Sales, sales returns, purchases, purchases', 'returns, carriage inwards and inventory'], 'Changes', 'Changes by the same amount', C.tealLight, C.tealDark],
    ['Other income and expenses', ['Discounts, rent, commission,', 'wages, carriage outwards, repairs'], 'No change', 'Changes', C.cream, C.olive],
    ['Assets, liabilities, capital or drawings only', ['Statement of financial position items only'], 'No change', 'No change', '#e9ecef', C.muted],
  ];
  o.push(t(300, 134, 'Error is in...', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(588, 134, 'Gross profit', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(765, 134, 'Profit for the year', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  rows.forEach(([head, ex, gp, pfy, fill, edge], i) => {
    const y = 150 + i * 118;
    o.push(rect(40, y, 820, 104, fill, edge, 3, 14));
    if (head.length > 30) {
      o.push(t(60, y + 40, 'Assets, liabilities,', { size: 19, weight: 700, fill: edge }), t(60, y + 64, 'capital or drawings only', { size: 19, weight: 700, fill: edge }));
    } else o.push(t(60, y + 40, head, { size: 19, weight: 700, fill: edge }));
    const base = head.length > 30 ? y + 86 : y + 62;
    ex.forEach((s, k) => o.push(t(60, base + k * 19, s, { size: 14, fill: C.muted })));
    o.push(rect(500, y + 28, 176, 48, '#ffffff', edge, 2.5, 24), t(588, y + 59, gp, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(rect(686, y + 20, 156, 64, '#ffffff', edge, 2.5, 20));
    if (pfy.length > 12) {
      o.push(t(764, y + 46, 'Changes by the', { size: 15, weight: 700, anchor: 'middle' }), t(764, y + 66, 'same amount', { size: 15, weight: 700, anchor: 'middle' }));
    } else o.push(t(764, y + 59, pfy, { size: 17, weight: 700, anchor: 'middle' }));
  });
  const n = note(40, 520, 820, [
    'Moving an amount between a trading item and an expense changes gross profit only.',
    ['Carriage inwards treated as carriage outwards: gross profit changes, profit for the year does not.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 30, 'Which profit does an error hit?', o.join('\n'));
}

export const figures = [
  { name: '01-which-profit', after: '## Two profit figures', svg: groups(),
    alt: 'Three rows showing which profit an error affects. Errors in trading items such as sales, purchases, carriage inwards and inventory change gross profit and change profit for the year by the same amount. Errors in other income and expenses leave gross profit unchanged and change profit for the year. Errors in assets, liabilities, capital or drawings only change neither profit. Moving an amount between a trading item and an expense changes gross profit but not profit for the year.',
    caption: 'Trading items change both profits; other income and expenses change profit for the year only.' },
];
