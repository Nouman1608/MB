// Marlow Bikes six-month forecast and Hartwell Joinery cash against profit.
import { C, svg, t, fin, rect, line, arrow, box, waterfall, GBP } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-cash-flow';
const BADFILL = '#f3d9c8';

function marlow() {
  const o = [];
  const bal = [7000, 7000, 6000, 0, 0, -5000];
  const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const yz = 330, sc = 0.025, x0 = 130, step = 72, bw = 48;
  o.push(line(x0 - 20, yz, x0 + 5 * step + bw + 14, yz, C.ink, 2.5));
  o.push(line(x0 - 20, yz - 8000 * sc - 10, x0 - 20, yz + 5000 * sc + 14, C.ink, 2.5));
  [-4000, 0, 4000, 8000].forEach((v) => {
    o.push(line(x0 - 28, yz - v * sc, x0 - 20, yz - v * sc, C.ink, 2));
    o.push(t(x0 - 34, yz - v * sc + 5, (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-GB'), { size: 14, anchor: 'end', fill: C.muted }));
  });
  o.push(t(x0 - 70, 112, 'Closing balance (£)', { size: 16, weight: 700 }));
  bal.forEach((v, i) => {
    const x = x0 + i * step;
    if (v > 0) {
      o.push(rect(x, yz - v * sc, bw, v * sc, C.teal, C.tealDark, 2.5, 3));
      o.push(t(x + bw / 2, yz - v * sc - 8, GBP(v), { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
    } else if (v < 0) {
      o.push(rect(x, yz, bw, -v * sc, BADFILL, C.rust, 2.5, 3));
      o.push(t(x + bw / 2, yz - v * sc + 22, GBP(v), { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
    } else {
      o.push(t(x + bw / 2, yz - 8, '£0', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
    }
    o.push(t(x + bw / 2, yz + 5000 * sc + 42, mon[i], { size: 16, weight: 700, anchor: 'middle' }));
  });
  // April callout
  const ax = x0 + 3 * step + bw / 2;
  o.push(t(ax - 6, yz - 96, 'April: equipment', { size: 15, weight: 700 }));
  o.push(t(ax - 6, yz - 77, '£12,000 paid', { size: 15, weight: 700 }));
  o.push(arrow(ax, yz - 66, ax, yz - 30, { color: C.ink, w: 3 }));
  // key
  const ky = yz + 5000 * sc + 74;
  o.push(rect(x0, ky - 13, 18, 14, C.teal, C.tealDark, 2, 3) + t(x0 + 24, ky, 'Cash above zero', { size: 14 }));
  o.push(rect(x0 + 170, ky - 13, 18, 14, BADFILL, C.rust, 2, 3) + t(x0 + 194, ky, 'Overdrawn', { size: 14 }));
  // right-hand callouts
  const b1 = box(590, 130, 280, { title: 'Sales in March to May fall 10%', body: ['June closes at −£14,400'], tone: 'rust', size: 17, tsize: 17 });
  const b2 = box(590, 130 + b1.h + 24, 280, { title: 'Lease the equipment at £1,000 a month', body: ['June closes at +£4,000'], tone: 'teal', size: 17, tsize: 17 });
  o.push(b1.svg, b2.svg);
  return fin('Marlow Bikes: closing cash balance by month', o, ky + 30, [
    'Opening balance £8,000 on 1 January; the closing balance falls to −£5,000 by June.',
    'A forecast gives early warning of the shortage, so there is time to act.',
    'Closing balance = opening balance + net cash flow.',
  ]);
}

function hartwell() {
  const o = [];
  o.push(waterfall({
    x0: 100, yz: 380, scale: 0.0043, colW: 90, gap: 24, labelY: 380 + 26, size: 14, valSize: 16, ticks: [0, 20000, 40000, 60000],
    steps: [
      { label: 'Profit before tax', v: 60000, kind: 'total' },
      { label: 'Depreciation and working capital adjustments', v: -6000, kind: 'delta' },
      { label: 'Cash from operations', v: 54000, kind: 'total' },
      { label: 'Equipment bought', v: -40000, kind: 'delta' },
      { label: 'New loan', v: 20000, kind: 'delta' },
      { label: 'Dividends paid', v: -10000, kind: 'delta' },
      { label: 'Net increase in cash', v: 24000, kind: 'total' },
    ],
  }));
  return fin('Hartwell Joinery: profit against cash', o, 380 + 120, [
    'Profit was £60,000 but cash rose by only £24,000.',
    'Trading produced £54,000 of cash; equipment, a loan and dividends did the rest.',
    'Depreciation is added back because no cash leaves the business.',
  ]);
}

export const figures = [
  { name: '01-marlow-bikes', after: '### Worked example 1: a six-month forecast', svg: marlow(),
    alt: 'Bar chart of Marlow Bikes forecast closing cash balance by month, January to June: 7,000, 7,000, 6,000, 0, 0 and minus 5,000 pounds, after equipment costing 12,000 pounds is paid in April. If sales in March to May fall 10 percent, June closes at minus 14,400 pounds. Leasing the equipment at 1,000 pounds a month would turn June into plus 4,000 pounds.',
    caption: 'Marlow Bikes: forecast closing balances, falling to −£5,000 in June after the April equipment purchase.' },
  { name: '02-hartwell', after: '### Worked example 3: the cash-flow statement', svg: hartwell(),
    alt: 'Waterfall chart for Hartwell Joinery. Profit before tax 60,000 pounds. Depreciation added back and working capital changes reduce it by 6,000 to cash from operations of 54,000. Equipment bought minus 40,000, new loan plus 20,000 and dividends paid minus 10,000 leave a net increase in cash of 24,000 pounds.',
    caption: 'Hartwell Joinery: profit of £60,000 becomes a cash increase of only £24,000.' },
];
