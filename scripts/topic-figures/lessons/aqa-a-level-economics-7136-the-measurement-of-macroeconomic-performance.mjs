// Figures for AQA A Level Economics 7136, The measurement of macroeconomic performance.
// Uses only the lesson's invented Country G basket, price index series, GDP figures and Country L PPP example.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
const TEAL = { fill: C.tealDark };

export const slug = 'aqa-a-level-economics-7136-the-measurement-of-macroeconomic-performance';

// ---------- 1. Weighted index ----------
function weights() {
  const o = [];
  const rows = [['Food', 30, 108, '3,240', 3240, C.blue], ['Housing', 40, 104, '4,160', 4160, C.tealDark], ['Transport', 20, 95, '1,900', 1900, C.olive], ['Leisure', 10, 110, '1,100', 1100, C.rust]];
  o.push(tx(50, 130, 'Country G basket: weight × price index (base year = 100)', C.ink, 17));
  rows.forEach(([n, w, i, p, v, col], k) => {
    const y = 160 + k * 62;
    o.push(tx(50, y + 22, n, C.ink, 18));
    o.push(tx(50, y + 42, `weight ${w}, index ${i}`, C.muted, 13, 'start', 400));
    o.push(rect(230, y + 4, v * 0.07, 44, col, C.ink, 2.5, 0));
    o.push(tx(230 + v * 0.07 + 12, y + 33, `${w} × ${i} = ${p}`, C.ink, 17));
  });
  o.push(line(50, 418, 850, 418, C.ink, 2.5));
  o.push(tx(50, 452, 'Total 10,400', C.ink, 19));
  o.push(tx(230, 452, '10,400 ÷ 100 = 104.0: prices are on average 4% higher than in the base year', C.tealDark, 17));
  return finish('Country G: a weighted price index', 480, o, [
    'Weighted index = sum of (weight × index) ÷ sum of weights = 10,400 ÷ 100 = 104.0.',
    'Leisure prices rose most (10%) but carry a small weight, so they add little to the overall figure.',
    ['Housing rose less (4%) but has the largest weight.', TEAL],
  ]);
}

// ---------- 2. Rebasing ----------
function rebase() {
  const o = [];
  const yrs = ['2020', '2021', '2022', '2023'], a = ['100', '104', '112', '117'], b = ['89.3', '92.9', '100', '104.5'];
  const cx = (i) => 270 + i * 150;
  yrs.forEach((y, i) => o.push(tx(cx(i) + 65, 140, y, i === 2 ? C.rust : C.ink, 20, 'middle')));
  o.push(tx(50, 205, 'Price index', C.ink, 17));
  o.push(tx(50, 226, '2020 = 100', C.muted, 14, 'start', 400));
  o.push(tx(50, 345, 'Rebased', C.ink, 17));
  o.push(tx(50, 366, '2022 = 100', C.muted, 14, 'start', 400));
  yrs.forEach((y, i) => {
    const hi = i === 2;
    o.push(rect(cx(i), 170, 130, 70, hi ? '#f3d9c8' : C.cream, hi ? C.rust : C.ink, 2.5, 12));
    o.push(tx(cx(i) + 65, 214, a[i], C.ink, 24, 'middle'));
    o.push(arrow(cx(i) + 65, 244, cx(i) + 65, 304, { color: C.ink, w: 3 }));
    o.push(rect(cx(i), 308, 130, 70, hi ? '#f3d9c8' : C.tealLight, hi ? C.rust : C.tealDark, 2.5, 12));
    o.push(tx(cx(i) + 65, 352, b[i], C.ink, 24, 'middle'));
  });
  o.push(tx(50, 282, '÷ 112 × 100', C.tealDark, 16));
  o.push(rect(570, 405, 280, 52, '#ffffff', C.panelEdge, 2.5, 12));
  o.push(tx(710, 428, '2022 to 2023: 5 ÷ 112 × 100', C.ink, 15, 'middle', 700));
  o.push(tx(710, 447, '= 4.5%, not 5%', C.rust, 15, 'middle'));
  return finish('Rebasing a price index to 2022 = 100', 485, o, [
    'The percentage change between two non-base years is not the difference in index points.',
    'To rebase, divide each value by the new base year value (112) and multiply by 100.',
    ['Rebasing helps when comparing series that have different base years.', TEAL],
  ]);
}

// ---------- 3. Nominal to real ----------
function real() {
  const o = [];
  const base = 420, sc = 0.1;
  o.push(line(60, base, 840, base, C.ink, 2.5));
  const bars = [[110, 2400, 'Year 1', 'nominal = real', C.blue], [370, 2650, 'Year 2', 'nominal', C.rust], [630, 2500, 'Year 2', 'real, at Year 1 prices', C.tealDark]];
  bars.forEach(([x, v, a, b, col]) => {
    o.push(rect(x, base - v * sc, 150, v * sc, col, C.ink, 2.5, 0));
    o.push(tx(x + 75, base - v * sc - 10, v.toLocaleString('en-GB'), C.ink, 20, 'middle'));
    o.push(tx(x + 75, base + 24, a, C.ink, 15, 'middle'));
    o.push(tx(x + 75, base + 44, b, C.muted, 14, 'middle', 400));
  });
  o.push(arrow(528, base - 2650 * sc + 40, 626, base - 2500 * sc + 40, { color: C.ink, w: 3 }));
  o.push(tx(578, base - 2650 * sc + 16, '÷ 1.06', C.ink, 17, 'middle'));
  o.push(tx(578, base - 2650 * sc + 34, 'price index 106', C.muted, 13, 'middle', 400));
  o.push(tx(60, 118, 'Nominal growth 10.4%', C.rust, 18));
  o.push(tx(60, 144, 'Real growth 4.2%', C.tealDark, 18));
  o.push(tx(450, base + 78, 'GDP in billion; price index Year 1 = 100', C.muted, 13, 'middle', 400));
  return finish('Country G: nominal and real GDP', 520, o, [
    'Real GDP in Year 2 = 2,650 ÷ 1.06 = 2,500 billion, at Year 1 prices.',
    'Real growth = (2,500 − 2,400) ÷ 2,400 × 100 = 4.2%, while nominal growth was 10.4%.',
    ['Population rises from 50 to 50.5 million: real GDP per capita grows 3.1%, more slowly than real GDP.', TEAL],
  ]);
}

// ---------- 4. PPP ----------
function ppp() {
  const o = [];
  o.push(rect(215, 112, 470, 60, C.cream, C.ink, 2.5, 12));
  o.push(tx(450, 150, 'Country L: GDP per capita 600,000 local units', C.ink, 18, 'middle'));
  o.push(line(215, 142, 32, 142, C.ink, 3));
  o.push(line(32, 142, 32, 430, C.ink, 3));
  const rows = [
    [215, 'Market exchange rate', ['40 local units per US dollar'], 15000, '15,000 dollars', C.blue],
    [370, 'PPP rate', ['If a basket costing 1 dollar in the USA', 'costs 20 local units in Country L,', 'the PPP rate is 20 local units per dollar'], 30000, '30,000 dollars', C.tealDark],
  ];
  rows.forEach(([y, h, body, v, lab, col]) => {
    o.push(arrow(32, y + 60, 48, y + 60, { color: C.ink, w: 3 }));
    o.push(panel(50, y, 370, 125, '#ffffff', col));
    o.push(tx(66, y + 32, h, col, 18));
    body.forEach((l, j) => o.push(tx(66, y + 62 + j * 21, l, C.ink, 14.5, 'start', 400)));
    o.push(rect(450, y + 32, v * 0.007, 60, col, C.ink, 2.5, 0));
    o.push(tx(450 + v * 0.007 + 12, y + 70, lab, C.ink, 18));
  });
  return finish('Country L: market rate versus PPP', 520, o, [
    'Market exchange rates do not reflect what money buys locally.',
    'The PPP figure is the better guide to living standards, because it adjusts for the cost of living.',
    ['At market rates 600,000 ÷ 40 = 15,000 dollars; at PPP the lesson gives 30,000 dollars.', TEAL],
  ]);
}

export const figures = [
  { name: '01-weighted-index', after: '## Index numbers: calculating with weights', svg: weights(),
    alt: 'Bar chart for the Country G price basket. Food: weight 30 times index 108 is 3,240. Housing: 40 times 104 is 4,160. Transport: 20 times 95 is 1,900. Leisure: 10 times 110 is 1,100. The total is 10,400, and dividing by 100 gives a weighted index of 104.0, so prices are 4 per cent higher than in the base year.',
    caption: 'Each group contributes its weight times its price index.' },
  { name: '02-rebasing', after: '## Index numbers: rebasing and comparing years', svg: rebase(),
    alt: 'Two rows of boxes for 2020 to 2023. The price index with 2020 equal to 100 reads 100, 104, 112 and 117. Dividing each by 112 and multiplying by 100 rebases it to 2022 equal to 100: 89.3, 92.9, 100 and 104.5. The change from 2022 to 2023 is 4.5 per cent, not 5.',
    caption: 'Rebasing divides each value by the new base year value and multiplies by 100.' },
  { name: '03-nominal-to-real', after: '## From nominal to real', svg: real(),
    alt: 'Bar chart of Country G GDP in billion. Year 1 is 2,400. Year 2 nominal GDP is 2,650. Dividing by the price index of 1.06 gives Year 2 real GDP of 2,500 at Year 1 prices. Nominal growth is 10.4 per cent and real growth is 4.2 per cent.',
    caption: 'Removing the effect of price changes turns 10.4% nominal growth into 4.2% real growth.' },
  { name: '04-market-rate-and-ppp', after: '## National income data and living standards', svg: ppp(),
    alt: 'Country L has GDP per capita of 600,000 local units. At the market exchange rate of 40 local units per US dollar that is worth 15,000 dollars. At the PPP rate of 20 local units per dollar, because the basket costing 1 dollar in the USA costs 20 local units in Country L, income per head is 30,000 dollars.',
    caption: 'Income per head at the market exchange rate and at PPP.' },
];
