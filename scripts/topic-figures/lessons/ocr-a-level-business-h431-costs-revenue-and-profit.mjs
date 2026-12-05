// Figures for OCR A Level Business H431, Costs, revenue and profit: Tarn Furniture and Ashby Joinery.
import { C, t, fin, table, pill, same, fmt } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-costs-revenue-and-profit';

function tarn() {
  const fixed = 60000, vc = 140, price = 300, q = 900;
  const tvc = vc * q, tc = fixed + tvc, ac = tc / q, rev = price * q, profit = rev - tc;
  same(tvc, 126000, 'tvc'); same(tc, 186000, 'tc'); same(+ac.toFixed(2), 206.67, 'ac');
  same(rev, 270000, 'rev'); same(rev / q, 300, 'ar'); same(profit, 84000, 'profit');
  const hd = pill(450, 132, 800, 44, 'Fixed costs £60,000 · variable cost £140 a table · price £300 · output 900 tables', { size: 17, fill: C.cream, edge: C.olive });
  const tb = table(80, 172, [{ w: 250, bold: true }, { w: 290 }, { w: 200, align: 'end', bold: true }], [
    ['Measure', 'Working', 'Result'],
    ['Total variable cost', '900 × £140', '£126,000'],
    ['Total cost', '£60,000 + £126,000', '£186,000'],
    ['Average cost', '£186,000 ÷ 900', '£206.67'],
    ['Total revenue', '900 × £300', '£270,000'],
    ['Average revenue', '£270,000 ÷ 900', '£300 (= price)'],
    ['Profit', '£270,000 − £186,000', '£84,000'],
  ], { size: 18 });
  return fin('Tarn Furniture: costs, revenue and profit', [hd, tb.svg], 172 + tb.h + 24, [
    'Divide total cost, not fixed cost, by output to get average cost.',
    'Average revenue equals price.',
  ]);
}

function ashby() {
  const oh = 58500, hrs = 3900, rate = oh / hrs;
  same(rate, 15, 'rate');
  same(3 * rate, 45, 'ohT'); same(0.5 * rate, 7.5, 'ohC');
  same(140 + 45, 185, 'fcT'); same(38 + 7.5, 45.5, 'fcC');
  same(300 - 185, 115, 'pT'); same(70 - 45.5, 24.5, 'pC');
  same(300 - 140, 160, 'cT'); same(70 - 38, 32, 'cC');
  same(50 - 45.5, 4.5, 'ord1'); same(50 - 38, 12, 'ord2');
  same(900 * 115 + 2400 * 24.5, 162300, 'tot'); same(900 * 160 + 2400 * 32 - oh, 162300, 'tot2');
  const hd = pill(450, 132, 800, 44, 'Overheads £58,500 ÷ 3,900 labour hours = £15 per labour hour', { size: 17, fill: C.cream, edge: C.olive });
  const tb = table(80, 172, [{ w: 340, bold: true }, { w: 200, align: 'end' }, { w: 200, align: 'end' }], [
    ['Per unit', 'Table', 'Chair'],
    ['Absorption: overhead charged (hours × £15)', '£45', '£7.50'],
    ['Absorption: full cost', '£185', '£45.50'],
    ['Absorption: profit per unit', '£115', '£24.50'],
    ['Marginal: contribution per unit', '£160', '£32'],
  ], { size: 17 });
  const y = 172 + tb.h + 24;
  return fin('Ashby Joinery: absorption against marginal costing', [hd, tb.svg], y, [
    'Total profit is £162,300 under both methods.',
    'A £50 special order for chairs: profit £4.50 each under absorption costing,',
    'but contribution £12 each under marginal costing.',
  ]);
}

export const figures = [
  { name: '01-tarn-costs', after: '### Worked example 1: the terms in use', svg: tarn(),
    alt: 'Table of Tarn Furniture workings with fixed costs 60,000 pounds, variable cost 140 pounds a table, price 300 pounds and output 900 tables. Total variable cost 126,000 pounds; total cost 186,000 pounds; average cost 206.67 pounds; total revenue 270,000 pounds; average revenue 300 pounds, equal to the price; profit 84,000 pounds.',
    caption: 'Tarn Furniture: total cost, average cost, revenue and profit for 900 tables.' },
  { name: '02-ashby-methods', after: '### Worked example 2: absorption against marginal costing', svg: ashby(),
    alt: 'Table comparing Ashby Joinery products. Overheads of 58,500 pounds over 3,900 labour hours give 15 pounds per labour hour. Under absorption costing a table is charged 45 pounds overhead, has full cost 185 pounds and profit 115 pounds; a chair is charged 7.50 pounds, has full cost 45.50 pounds and profit 24.50 pounds. Under marginal costing contribution is 160 pounds per table and 32 pounds per chair. Total profit is 162,300 pounds either way.',
    caption: 'Ashby Joinery: absorption costing and marginal costing give different product figures but the same total profit.' },
];
