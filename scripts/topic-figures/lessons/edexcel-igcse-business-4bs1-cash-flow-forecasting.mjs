// Edexcel IGCSE Business 4BS1, Cash flow forecasting: the structure of a forecast (3.2.2).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-cash-flow-forecasting';

function forecast() {
  const o = [];
  const month = (x, n) => o.push(card(x, 130, 340, 340, n, [
    ['Total inflows', { fill: C.tealDark, weight: 700 }],
    ['Total outflows', { fill: C.rust, weight: 700 }],
    ['Net cash flow', { weight: 700 }],
    ['= inflows − outflows', { size: 16, fill: C.muted }],
    ['Opening balance', { weight: 700 }],
    ['Closing balance', { weight: 700 }],
    ['= opening + net cash flow', { size: 16, fill: C.muted }],
  ], { color: 'white', lh: 38, top: 36 }));
  month(30, 'Month 1'); month(530, 'Month 2');
  o.push(right(374, 526, 450, C.blue, 'ah'));
  o.push(text(450, 392, ['closing balance', 'becomes next', 'month’s opening'], { size: 16, anchor: 'middle', fill: C.blue, weight: 700, lh: 22 }));
  o.push(card(30, 500, 840, 130, 'Reading the table', [
    'The opening balance of each month is the previous month’s closing balance.',
    'A negative figure in brackets, such as (3,500), means the business is overdrawn.',
  ], { color: 'sand', size: 16, lh: 28 }));
  return svg(900, 660, 'How a cash-flow forecast is built', body(o));
}

export const figures = [
  { name: '01-forecast-structure', after: '## The structure of a forecast', svg: forecast(),
    alt: 'Two month columns of a cash-flow forecast. Each shows total inflows, total outflows, net cash flow equals inflows minus outflows, opening balance, and closing balance equals opening balance plus net cash flow. An arrow shows Month 1 closing balance becoming Month 2 opening balance. A negative figure in brackets means the business is overdrawn.',
    caption: 'Net cash flow = inflows - outflows; closing balance = opening balance + net cash flow; each closing balance becomes the next opening balance.' },
];
