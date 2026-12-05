// Figure for OCR A Level Business H431: income statements (Brunel Cycles plc worked statement).
import { C, svg, t, table, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-income-statements';

const rev = 1250000, cos = 80000 + 640000 - 95000, gp = rev - cos, op = gp - 95000 - 180000 + 10000, pbt = op - 24000, tax = 0.25 * pbt, pat = pbt - tax, ret = pat - 100000;
eq(cos, 625000, 'cos'); eq(gp, 625000, 'gp'); eq(op, 360000, 'op'); eq(pbt, 336000, 'pbt'); eq(tax, 84000, 'tax'); eq(pat, 252000, 'pat'); eq(ret, 152000, 'ret');
const m = (x) => (Math.round(x / rev * 1000) / 10).toFixed(1) + '%';
eq(Number(m(gp).slice(0, -1)), 50.0, 'gm'); eq(Number(m(op).slice(0, -1)), 28.8, 'om'); eq(Number(m(pat).slice(0, -1)), 20.2, 'nm');

function fig() {
  const hl = (s) => ({ s, bold: true, fill: '#dce9e7' });
  const rows = [
    ['Line', '£', 'Margin'],
    ['Revenue', '1,250,000', ''],
    ['Cost of sales (80,000 + 640,000 − 95,000)', '(625,000)', ''],
    [hl('Gross profit'), hl('625,000'), hl('50.0%')],
    ['Distribution costs', '(95,000)', ''],
    ['Administrative expenses', '(180,000)', ''],
    ['Other operating income (rent received)', '10,000', ''],
    [hl('Operating profit'), hl('360,000'), hl('28.8%')],
    ['Finance costs (interest paid)', '(24,000)', ''],
    [hl('Profit before tax'), hl('336,000'), hl('')],
    ['Tax (25% of profit before tax)', '(84,000)', ''],
    [hl('Profit for the year (net profit)'), hl('252,000'), hl('20.2%')],
    ['Dividends', '(100,000)', ''],
    [hl('Retained profit'), hl('152,000'), hl('')],
  ];
  const tb = table(60, 100, [{ w: 450 }, { w: 170, align: 'end' }, { w: 150, align: 'middle' }], rows, { size: 16, pad: 6, zebra: false });
  const y = 100 + tb.h + 36;
  const foot = t(450, y, 'Brunel Cycles plc (invented). Each margin = that profit ÷ revenue × 100.', { size: 15, anchor: 'middle', fill: C.muted });
  return svg(900, y + 30, 'An income statement completed', tb.svg + foot);
}

export const figures = [
  { name: '01-brunel', after: '### Worked example 1: completing an income statement', svg: fig(),
    alt: 'Income statement for Brunel Cycles plc. Revenue 1,250,000 pounds; cost of sales 625,000 (opening inventory 80,000 plus purchases 640,000 less closing inventory 95,000); gross profit 625,000, margin 50.0 percent; distribution costs 95,000, administrative expenses 180,000 and other operating income 10,000 give operating profit 360,000, margin 28.8 percent; interest 24,000 gives profit before tax 336,000; tax at 25 percent 84,000 gives profit for the year 252,000, margin 20.2 percent; dividends 100,000 leave retained profit 152,000.',
    caption: 'Brunel Cycles plc: the income statement from revenue to retained profit, with the three margins.' },
];
