// Figure for Edexcel IGCSE Accounting 4AC1, Capital and revenue expenditure (2.4): where each goes and the notes' 5,000 mini-example.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-capital-expenditure-and-revenue-expenditure';
const W = 900;

function fig() {
  const o = [];
  const col = (x, head, fill, edge, items) => {
    o.push(card(x, 100, 400, 270, head, fill, edge));
    items.forEach(([k, v], i) => {
      o.push(ft(x + 20, 170 + i * 50, k, 360, { size: 15, weight: 700, fill: C.muted }));
      o.push(ft(x + 20, 192 + i * 50, v, 360, { size: 17 }));
    });
  };
  col(40, 'Capital expenditure', C.tealLight, C.tealDark, [
    ['Ledger', 'Debit a non-current asset account'],
    ['Financial statement', 'Statement of financial position'],
    ['Periods that benefit', 'Several'],
    ['Charged to profit through', 'Depreciation over the asset’s life'],
  ]);
  col(460, 'Revenue expenditure', C.cream, C.olive, [
    ['Ledger', 'Debit an expense account'],
    ['Financial statement', 'Income statement, in full this period'],
    ['Periods that benefit', 'This one'],
    ['Charged to profit through', 'The expense itself'],
  ]);
  o.push(rect(40, 392, 820, 198, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(ft(60, 424, 'Equipment of 5,000 expensed in Year 1: 5-year straight line, nil residual', 780, { size: 17, weight: 700 }));
  const bars = [['Year 1', -4000, 'understated by 4,000'], ['Years 2 to 5', 1000, 'overstated by 1,000 each year']];
  const zero = 520;
  o.push(`<line x1="${zero}" y1="444" x2="${zero}" y2="536" stroke="${C.ink}" stroke-width="2.5"/>`);
  bars.forEach(([lab, v, txt], i) => {
    const y = 456 + i * 46;
    o.push(ft(70, y + 24, lab, 130, { size: 17, weight: 700 }));
    const w = Math.abs(v) / 4000 * 240;
    const x = v < 0 ? zero - w : zero;
    o.push(rect(x, y, w, 34, v < 0 ? '#e8c4ad' : C.teal, v < 0 ? C.rust : C.tealDark, 2.5, 4));
    o.push(ft(v < 0 ? x + w / 2 : zero + w + 12, y + 24, txt, 330, { size: 16, anchor: v < 0 ? 'middle' : 'start', fill: C.ink, weight: 700 }));
  });
  o.push(ft(60, 574, 'Profit effect shown; carrying value missing at the end of Year 1: 4,000.', 780, { size: 15, fill: C.muted }));
  return svg(W, 610, 'Capital or revenue expenditure', o.join('\n'));
}

export const figures = [
  { name: '01-capital-vs-revenue', after: '## Why correct treatment matters', svg: fig(),
    alt: 'Comparison of capital and revenue expenditure. Capital: debit a non-current asset account, shown in the statement of financial position, benefits several periods, charged to profit through depreciation. Revenue: debit an expense account, shown in the income statement in full this period, benefits this period only. Example: equipment of 5,000 on a 5-year straight line with nil residual value is expensed in Year 1; Year 1 profit is understated by 4,000 and Years 2 to 5 are each overstated by 1,000.',
    caption: 'Where capital and revenue expenditure go, and what expensing a 5,000 asset does to profit.' },
];
