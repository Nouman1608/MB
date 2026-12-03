// Figures for Edexcel IAL Business YBS11, External influences (2.3.5).
// Numbers are the lesson's own: Brannock timber 240,000 +6%, profit 60,000 -> 45,600; EUR 120 cabinet and
// EUR 60,000 fittings at 0.90 vs 0.80; loan 200,000 at 4% vs 6%; tax on 80,000 at 25% vs 28%; shares 30/24/18/14/14 of $10m.
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-external-influences';
const W = 900;

// ---------- 1. Inflation: 6% on costs -> 24% off profit ----------
function inflation() {
  const o = [];
  const x0 = 200, sc = 600 / 260000;
  o.push(t(60, 150, 'Timber bill', { size: 20, weight: 700 }));
  o.push(t(60, 174, 'per year ($)', { size: 14, fill: C.muted }));
  o.push(rect(x0, 130, 240000 * sc, 60, C.tealLight, C.tealDark, 3, 4));
  o.push(t(x0 + 120000 * sc, 168, '240,000', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(rect(x0 + 240000 * sc, 130, 14400 * sc, 60, '#f3d9c8', C.rust, 3, 4));
  o.push(t(x0 + 247200 * sc, 118, '+14,400 (6% rise)', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));

  o.push(t(60, 270, 'Profit', { size: 20, weight: 700 }));
  o.push(t(60, 294, 'per year ($)', { size: 14, fill: C.muted }));
  o.push(rect(x0, 250, 45600 * sc, 60, C.cream, C.olive, 3, 4));
  o.push(t(x0 + 22800 * sc, 288, '45,600', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(rect(x0 + 45600 * sc, 250, 14400 * sc, 60, '#f3d9c8', C.rust, 3, 4));
  o.push(t(x0 + 45600 * sc + 14400 * sc / 2, 238, 'lost 14,400', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(x0 + 60000 * sc + 24, 288, 'was 60,000', { size: 17, fill: C.muted }));
  o.push(t(640, 288, '24% fall', { size: 34, weight: 700, fill: C.rust }));
  const n = note(50, 350, 800, [
    'Extra cost = 6% × 240,000 = $14,400.   Profit = 60,000 − 14,400 = $45,600.',
    'Fall in profit = 14,400 ÷ 60,000 × 100 = 24%.',
    ['A small cost rise hits hard because profit is a small fraction of the cost base.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 350 + n.height + 40, 'Inflation: a 6% cost rise cuts profit by 24%', o.join('\n'));
}

// ---------- 2. Exchange rate: exporter gains, importer pays more ----------
function exchange() {
  const o = [];
  const panels = [
    { x: 50, title: 'Exporter', sub: 'Cabinet sold for EUR 120: dollars received', a: 133.33, b: 150, la: '$133.33', lb: '$150.00', max: 150, col: C.tealLight, edge: C.tealDark },
    { x: 470, title: 'Importer', sub: 'EUR 60,000 of fittings: dollar cost', a: 66667, b: 75000, la: '$66,667', lb: '$75,000', max: 75000, col: '#f3d9c8', edge: C.rust },
  ];
  const base = 400, H = 190;
  panels.forEach((p) => {
    o.push(rect(p.x, 100, 380, 340, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(p.x + 190, 134, p.title, { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(p.x + 190, 158, p.sub, { size: 15, anchor: 'middle', fill: C.muted }));
    o.push(line(p.x + 30, base, p.x + 350, base, C.ink, 3));
    [[p.a, p.la, 'at $1 = EUR 0.90', 60], [p.b, p.lb, 'at $1 = EUR 0.80', 215]].forEach(([v, lab, cap, dx], i) => {
      const h = (v / p.max) * H;
      o.push(rect(p.x + dx, base - h, 105, h, i ? p.col : '#eef1f1', i ? p.edge : C.muted, 3, 4));
      o.push(t(p.x + dx + 52, base - h - 10, lab, { size: 20, weight: 700, anchor: 'middle', fill: i ? p.edge : C.ink }));
      o.push(t(p.x + dx + 52, base + 26, cap, { size: 14, anchor: 'middle' }));
    });
  });
  const n = note(50, 460, 800, [
    'The dollar depreciates from EUR 0.90 to EUR 0.80 per $1.',
    'Export receipt: 120 ÷ 0.90 = $133.33, but 120 ÷ 0.80 = $150.00.',
    'Import cost: 60,000 ÷ 0.90 = $66,667, but 60,000 ÷ 0.80 = $75,000 (an extra $8,333).',
    ['The effect depends on whether the firm exports, imports or both.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 460 + n.height + 40, 'Depreciation: exporters gain, importers pay more', o.join('\n'));
}

// ---------- 3. Interest and tax ----------
function ratesTax() {
  const o = [];
  const base = 360;
  o.push(rect(50, 100, 380, 310, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(240, 134, 'Interest on a $200,000 loan', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(line(80, base, 400, base, C.ink, 3));
  [[8000, '4%', 100], [12000, '6%', 250]].forEach(([v, r, dx], i) => {
    const h = (v / 12000) * 160;
    o.push(rect(dx, base - h, 100, h, i ? '#f3d9c8' : C.tealLight, i ? C.rust : C.tealDark, 3, 4));
    o.push(t(dx + 50, base - h - 10, `$${v.toLocaleString('en-GB')}`, { size: 20, weight: 700, anchor: 'middle', fill: i ? C.rust : C.tealDark }));
    o.push(t(dx + 50, base + 26, `at ${r}`, { size: 16, weight: 700, anchor: 'middle' }));
  });
  o.push(t(240, 164, '+50% in interest', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));

  o.push(rect(470, 100, 380, 310, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(660, 134, 'Tax on $80,000 pre-tax profit', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(line(500, base, 820, base, C.ink, 3));
  [[20000, 60000, '25%', 520], [22400, 57600, '28%', 670]].forEach(([tax, kept, r, dx]) => {
    const sc = 160 / 80000;
    o.push(rect(dx, base - kept * sc, 100, kept * sc, C.tealLight, C.tealDark, 3, 2));
    o.push(t(dx + 50, base - kept * sc / 2 + 7, kept.toLocaleString('en-GB'), { size: 19, weight: 700, anchor: 'middle' }));
    o.push(rect(dx, base - (kept + tax) * sc, 100, tax * sc, '#f3d9c8', C.rust, 3, 2));
    o.push(t(dx + 50, base - (kept + tax) * sc - 8, 'tax ' + tax.toLocaleString('en-GB'), { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(t(dx + 50, base + 26, `at ${r}`, { size: 16, weight: 700, anchor: 'middle' }));
  });
  o.push(t(660, 164, 'teal = profit kept', { size: 14, anchor: 'middle', fill: C.muted }));
  const n = note(50, 430, 800, [
    'Interest: 4% of 200,000 = $8,000; 6% = $12,000. A 2 percentage point rise adds 50% to the bill.',
    'Corporation tax: 25% takes $20,000 (leaving $60,000); 28% takes $22,400 (leaving $57,600).',
    ['Highly geared firms feel interest rises most; higher tax leaves less profit to reinvest.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'Interest rates and taxation: what small changes cost', o.join('\n'));
}

// ---------- 4. Market shares ----------
function shares() {
  const o = [];
  const x0 = 150, w = 600;
  const parts = [[30, '$3.0m', 'Leader'], [24, '$2.4m', ''], [18, '$1.8m', ''], [14, '$1.4m', ''], [14, '$1.4m', '']];
  const fills = [[C.tealLight, C.tealDark], [C.cream, C.olive], ['#dfe9f6', C.blue], ['#f3d9c8', C.rust], ['#f3d9c8', C.rust]];
  o.push(t(450, 108, 'Market worth $10m, split by share', { size: 19, weight: 700, anchor: 'middle' }));
  let x = x0;
  parts.forEach(([p, sales, tag], i) => {
    const ww = (w * p) / 100;
    o.push(rect(x, 150, ww, 90, fills[i][0], fills[i][1], 3, 4));
    o.push(t(x + ww / 2, 205, `${p}%`, { size: 24, weight: 700, anchor: 'middle' }));
    o.push(t(x + ww / 2, 276, sales, { size: 18, weight: 700, anchor: 'middle', fill: fills[i][1] }));
    if (tag) o.push(t(x + ww / 2, 138, tag, { size: 15, weight: 700, anchor: 'middle', fill: fills[i][1] }));
    x += ww;
  });
  o.push(t(660, 138, 'smallest rivals', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(60, 276, 'Sales', { size: 16, fill: C.muted }));
  const n = note(50, 320, 800, [
    'Leader: 30% × $10m = $3.0m.   Smallest rivals: 14% × $10m = $1.4m each.',
    'The leader is more than twice the size of either small rival.',
    ['A price war by the leader would be hard for the smaller firms to follow.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 320 + n.height + 40, 'Competitive environment: five firms, one market', o.join('\n'));
}

export const figures = [
  { name: '01-inflation-profit', after: '## Inflation', svg: inflation(),
    alt: 'Bar diagram. Brannock Joinery spends 240,000 dollars a year on timber and timber prices rise 6 percent, adding 14,400 dollars. Profit of 60,000 falls to 45,600, a fall of 24 percent.',
    caption: 'A 6% rise in timber costs removes 24% of profit.' },
  { name: '02-exchange-rates', after: '## Exchange rates', svg: exchange(),
    alt: 'Two bar charts for a dollar depreciating from 0.90 to 0.80 euros per dollar. An exporter selling a cabinet for 120 euros receives 133.33 dollars then 150 dollars. An importer paying 60,000 euros for fittings pays 66,667 dollars then 75,000 dollars.',
    caption: 'Depreciation lifts export receipts and raises import costs.' },
  { name: '03-interest-and-tax', after: '## Taxation and government spending', svg: ratesTax(),
    alt: 'Left: interest on a 200,000 dollar loan is 8,000 dollars at 4 percent and 12,000 dollars at 6 percent. Right: tax on 80,000 dollars of profit takes 20,000 at 25 percent, leaving 60,000, and 22,400 at 28 percent, leaving 57,600.',
    caption: 'Higher interest rates and tax rates both cut what the firm keeps.' },
  { name: '04-market-shares', after: '## The competitive environment', svg: shares(),
    alt: 'A bar split into five market shares of a 10 million dollar market: 30, 24, 18, 14 and 14 percent, worth 3.0, 2.4, 1.8, 1.4 and 1.4 million dollars. The leader is more than twice the size of either smallest rival.',
    caption: 'The leader is over twice the size of the smallest rivals.' },
];
