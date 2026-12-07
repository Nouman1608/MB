// Figures for OCR A Level Business H431, Productivity: Orchard Joinery methods compared.
import { C, svg, t, fin, table, same, fmt } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-productivity';

function methods() {
  const base = 52000, cu = 8, cap = 400000;
  const A = { cost: 30000, rise: 0.06 }, B = { cost: 120000, rise: 0.15 }, Cc = { cost: 18000, rise: 0.04 };
  const eA = base * A.rise * cu, eB = base * B.rise * cu, eC = base * Cc.rise * cu;
  same(eA, 24960, 'A'); same(eB, 62400, 'B'); same(eC, 16640, 'C');
  same(+(A.cost / eA).toFixed(2), 1.20, 'pbA'); same(+(B.cost / eB).toFixed(2), 1.92, 'pbB');
  same(Cc.cost - eC, 1360, 'netC');
  same(+(base / cap).toFixed(2), 0.13, 'cp0'); same(+(base * 1.15 / (cap + 120000)).toFixed(3), 0.115, 'cp1');
  same(base * A.rise, 3120, 'oA'); same(base * B.rise, 7800, 'oB'); same(base * Cc.rise, 2080, 'oC');
  const tb = table(40, 112, [{ w: 250, bold: true }, { w: 180 }, { w: 180 }, { w: 190 }], [
    ['', 'A: training', 'B: new machinery', 'C: annual bonus'],
    ['Cost', '£30,000 one-off', '£120,000 one-off', '£18,000 each year'],
    ['Rise in output', '+6% = 3,120 units', '+15% = 7,800 units', '+4% = 2,080 units'],
    ['Extra contribution a year (£8 a unit)', '£24,960', '£62,400', '£16,640'],
    ['Result', 'Payback 1.20 years', 'Payback 1.92 years', 'Net loss of £1,360 a year'],
  ], { size: 16 });
  return fin('Orchard Joinery: comparing three methods', [tb.svg], 112 + tb.h + 24, [
    'Base: 52,000 units, £8 contribution a unit, £400,000 capital employed',
    'Machinery lowers capital productivity: 0.13 units per £ falls to 0.115.',
    'Extra output only helps if it can be sold.',
  ]);
}

export const figures = [
  { name: '01-methods', after: '### Worked example 2: comparing methods', svg: methods(),
    alt: 'Table comparing three ways to raise productivity at Orchard Joinery, with base output 52,000 units and contribution 8 pounds a unit. Training costs 30,000 pounds once, raises output 6 percent, adds 24,960 pounds contribution a year and pays back in 1.20 years. New machinery costs 120,000 pounds once, raises output 15 percent, adds 62,400 pounds a year and pays back in 1.92 years. An annual bonus costs 18,000 pounds a year, raises output 4 percent, adds 16,640 pounds and makes a net loss of 1,360 pounds a year.',
    caption: 'Orchard Joinery: extra contribution and payback for training, machinery and a bonus scheme.' },
];
