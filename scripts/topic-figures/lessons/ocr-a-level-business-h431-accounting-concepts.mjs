// Penrose Printing: cash profit to accruals profit.
import { C, svg, t, fin, rect, waterfall } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-accounting-concepts';

function build() {
  const yz = 400, scale = 0.0072;
  const parts = [];
  parts.push(waterfall({
    x0: 120, yz, scale, colW: 112, gap: 40, labelY: yz + 28, ticks: [0, 10000, 20000, 30000, 40000],
    steps: [
      { label: 'Cash profit', v: 29200, kind: 'total' },
      { label: 'Sales earned but unpaid', v: 8000, kind: 'delta' },
      { label: 'Electricity accrued', v: -2400, kind: 'delta' },
      { label: 'Insurance prepaid for next year', v: 2700, kind: 'delta' },
      { label: 'Accruals profit', v: 37500, kind: 'total' },
    ],
  }));
  // key
  const ky = 100;
  parts.push(rect(120, ky - 14, 20, 16, C.tealDark, C.tealDark, 2, 3) + t(146, ky, 'Profit total', { size: 15 }));
  parts.push(rect(262, ky - 14, 20, 16, C.teal, C.tealDark, 2, 3) + t(288, ky, 'Adds to profit', { size: 15 }));
  parts.push(rect(430, ky - 14, 20, 16, '#f3d9c8', C.rust, 2, 3) + t(456, ky, 'Reduces profit', { size: 15 }));
  return fin('Penrose Printing: cash profit to accruals profit', parts, yz + 118, [
    'Accruals profit is £8,300 higher than cash profit.',
    'Revenue and costs are matched to the year they belong to, whatever cash moves.',
    'Costs under accruals: £142,800 + £2,400 − £2,700 = £142,500.',
  ]);
}

export const figures = [
  { name: '01-cash-accruals', after: '## Worked example 1: accruals (matching)', svg: build(),
    alt: 'Waterfall chart for Penrose Printing. Cash profit 29,200 pounds, plus 8,000 for sales earned but unpaid, minus 2,400 for electricity accrued, plus 2,700 for insurance prepaid for the next year, gives accruals profit of 37,500 pounds, which is 8,300 pounds higher than cash profit.',
    caption: 'Penrose Printing: moving from cash profit (£29,200) to accruals profit (£37,500).' },
];
