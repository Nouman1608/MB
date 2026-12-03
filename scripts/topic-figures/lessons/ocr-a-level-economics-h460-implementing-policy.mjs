// Figures for OCR A Level Economics H460, Implementing policy. All numbers are the lesson's own (invented countries).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const lines = (x, y, arr, col = C.ink, size = 15, anchor = 'start', weight = 400, lh = 20) => arr.map((s, i) => tx(x, y + i * lh, s, col, size, anchor, weight)).join('');
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};

export const slug = 'ocr-a-level-economics-h460-implementing-policy';
const TEAL = { fill: C.tealDark };

// ---------- 1. Match the instrument to the problem ----------
function matching() {
  const o = [];
  const rows = [
    [['High unemployment,', 'low inflation,', 'negative output gap'], ['Weak aggregate', 'demand'], ['Expansionary fiscal', 'or monetary policy'], 'd'],
    [['High inflation,', 'positive output gap'], ['Excess aggregate', 'demand'], ['Contractionary monetary', 'or fiscal policy'], 'd'],
    [['High inflation with', 'falling output'], ['Leftward shift of SRAS,', 'e.g. an energy price shock'], ['Mainly time; supply-side', 'measures over the longer term'], 's'],
    [['Slow trend growth,', 'weak productivity'], ['Limited long-run', 'aggregate supply'], ['Supply-side policy'], 's'],
    [['Persistent current account', 'deficit from poor', 'competitiveness'], ['High unit costs, weak', 'non-price factors'], ['Supply-side policy,', 'possibly a lower exchange rate'], 's'],
  ];
  o.push(tx(155, 120, 'PROBLEM', C.muted, 15, 'middle'));
  o.push(tx(465, 120, 'LIKELY CAUSE', C.muted, 15, 'middle'));
  o.push(tx(757, 120, 'INSTRUMENT', C.muted, 15, 'middle'));
  rows.forEach(([p, c, ins, kind], i) => {
    const y = 134 + i * 76, h = 66;
    const fill = kind === 'd' ? '#dfe9f6' : C.tealLight, edge = kind === 'd' ? C.blue : C.tealDark;
    o.push(rect(30, y, 250, h, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(lines(44, y + 38 - (p.length - 1) * 10, p, C.ink, 15, 'start', 700));
    o.push(arrow(284, y + h / 2, 326, y + h / 2, { color: C.ink, w: 2.5 }));
    o.push(rect(330, y, 270, h, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(lines(344, y + 38 - (c.length - 1) * 10, c, C.ink, 15));
    o.push(arrow(604, y + h / 2, 636, y + h / 2, { color: edge, w: 2.5, marker: kind === 'd' ? 'ah' : 'ahT' }));
    o.push(rect(640, y, 235, h, fill, edge, 3, 12));
    o.push(lines(652, y + 38 - (ins.length - 1) * 10, ins, C.ink, 14, 'start', 700));
  });
  return finish('Match the instrument to the problem', 134 + 5 * 76 + 14, o, [
    'Start every policy question by diagnosing the problem with the AD/AS model.',
    'Demand-side tools (blue) shift AD; supply-side tools (green) shift LRAS.',
    ['Using a demand tool for a supply problem is the most common error here.', TEAL],
  ]);
}

// ---------- 2. Average and marginal tax rates ----------
function taxes() {
  const o = [];
  const base = 392, k = 6.2;
  const groups = [[10000, '0', 0, 0, '0%'], [30000, '3,600', 12.0, 20, '12.0%'], [60000, '11,600', 19.3, 40, '19.3%']];
  [0, 10, 20, 30, 40].forEach((v) => { o.push(dash(110, base - v * k, 840, base - v * k, C.panelEdge, 1.5)); o.push(tx(102, base - v * k + 5, `${v}%`, C.muted, 14, 'end', 400)); });
  o.push(line(110, base, 840, base, C.ink, 3));
  o.push(rect(130, 106, 20, 16, C.teal, C.blue, 2.5, 3)); o.push(tx(158, 120, 'Average tax rate', C.ink, 15));
  o.push(rect(330, 106, 20, 16, '#f3d9c8', C.rust, 2.5, 3)); o.push(tx(358, 120, 'Marginal tax rate', C.ink, 15));
  groups.forEach(([inc, tax, avg, mar, avgLab], i) => {
    const gx = 150 + i * 235;
    o.push(rect(gx, base - avg * k, 80, avg * k, C.teal, C.blue, 3, 3));
    o.push(tx(gx + 40, base - avg * k - 8, avgLab, C.blue, 17, 'middle'));
    o.push(rect(gx + 90, base - mar * k, 80, mar * k, '#f3d9c8', C.rust, 3, 3));
    o.push(tx(gx + 130, base - mar * k - 8, `${mar}%`, C.rust, 17, 'middle'));
    o.push(tx(gx + 85, base + 26, `Income ${inc.toLocaleString('en-GB')} cu`, C.ink, 17, 'middle'));
    o.push(tx(gx + 85, base + 48, `Tax ${tax} cu`, C.muted, 15, 'middle', 400));
  });
  return finish('Average and marginal tax rates', 462, o, [
    'Bands: 0% on the first 12,000 cu; 20% to 50,000 cu; 40% above 50,000 cu.',
    'At 60,000 cu: 0.2 × 38,000 + 0.4 × 10,000 = 11,600, an average rate of 19.3%.',
    ['The average rate rises with income, so the tax is progressive.', TEAL],
  ], 'Invented income tax, in currency units (cu)');
}

// ---------- 3. Cyclical and structural deficit ----------
function deficit() {
  const o = [];
  const x0 = 100, k = 140;
  o.push(tx(450, 128, 'Budget deficit: 5.0% of GDP', C.ink, 22, 'middle'));
  o.push(rect(x0, 150, 1.5 * k, 90, C.cream, C.olive, 3, 6));
  o.push(tx(x0 + 0.75 * k, 190, 'Cyclical', C.ink, 19, 'middle'));
  o.push(tx(x0 + 0.75 * k, 218, '1.5%', C.olive, 22, 'middle'));
  o.push(rect(x0 + 1.5 * k, 150, 3.5 * k, 90, C.teal, C.tealDark, 3, 6));
  o.push(tx(x0 + 3.25 * k, 190, 'Structural', C.ink, 19, 'middle'));
  o.push(tx(x0 + 3.25 * k, 218, '3.5%', C.tealDark, 22, 'middle'));
  o.push(arrow(x0 + 0.75 * k, 330, x0 + 0.75 * k, 250, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(lines(x0 + 0.75 * k, 354, ['Closed by growth,', 'as the output gap closes'], C.ink, 15, 'middle', 700));
  o.push(arrow(x0 + 3.25 * k, 330, x0 + 3.25 * k, 250, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(lines(x0 + 3.25 * k, 354, ['Needs discretionary tax rises', 'or spending cuts'], C.ink, 15, 'middle', 700));
  o.push(tx(450, 100, 'Country Ardan: output gap −3%, each 1% of gap adds about 0.5% of GDP to the deficit', C.muted, 15, 'middle', 400));
  return finish('Cyclical and structural deficit', 410, o, [
    'Cyclical deficit = 3 × 0.5 = 1.5% of GDP; structural = 5.0 − 1.5 = 3.5%.',
    'Growth would close only the cyclical 1.5%.',
    ['The 0.5 response is itself an estimate, so the split is uncertain.', TEAL],
  ]);
}

// ---------- 4. Monetary transmission ----------
function transmission() {
  const o = [];
  o.push(rect(290, 90, 320, 56, C.cream, C.olive, 3.5, 14));
  o.push(tx(450, 126, 'Policy interest rate is cut', C.ink, 22, 'middle'));
  const cards = [
    ['Borrowing', ['Borrowing cheaper,', 'saving less rewarding:', 'consumption and', 'investment rise'], '#dfe9f6', C.blue],
    ['Mortgages', ['Payments fall for', 'variable-rate borrowers:', 'disposable income', 'rises'], C.tealLight, C.tealDark],
    ['Assets', ['Asset prices tend', 'to rise: household', 'wealth and confidence', 'increase'], C.cream, C.olive],
    ['Currency', ['Currency tends to', 'depreciate: exports', 'cheaper, imports', 'dearer'], '#f3d9c8', C.rust],
  ];
  cards.forEach(([h, ls, fill, edge], i) => {
    const x = 28 + i * 215;
    o.push(arrow(450, 148, x + 100, 196, { color: edge, w: 3 }));
    o.push(rect(x, 200, 200, 150, fill, edge, 3.5, 14));
    o.push(tx(x + 100, 228, h, edge, 19, 'middle'));
    o.push(lines(x + 100, 254, ls, C.ink, 15, 'middle'));
    o.push(arrow(x + 100, 352, 290 + i * 107, 392, { color: edge, w: 3 }));
  });
  o.push(rect(215, 396, 470, 62, C.tealLight, C.tealDark, 3.5, 14));
  o.push(tx(450, 424, 'AD shifts right', C.ink, 21, 'middle'));
  o.push(tx(450, 447, 'Real output and the price level rise', C.ink, 16, 'middle', 400));
  return finish('How a cut in interest rates works', 490, o, [
    'A rise in rates reverses each step.',
    'An inflation target anchors expectations, so prices and wages follow it.',
    ['QE: the central bank buys bonds; bond prices rise and long-term rates fall.', TEAL],
  ]);
}

export const figures = [
  { name: '01-match-instrument-to-problem', after: '## 1. Matching the instrument to the problem', svg: matching(),
    alt: 'Five macroeconomic problems matched to their likely cause and the instrument that targets it. Weak aggregate demand calls for expansionary fiscal or monetary policy. Excess aggregate demand calls for contractionary policy. An energy price shock shifting SRAS left needs mainly time. Limited long-run aggregate supply and poor competitiveness call for supply-side policy.',
    caption: 'Diagnose the cause first, then pick the instrument that targets it.' },
  { name: '02-average-and-marginal-tax-rates', after: '## 2. Fiscal policy calculations and concepts', svg: taxes(),
    alt: 'Bar chart of average and marginal tax rates for the invented income tax. At 10,000 cu both are 0 percent. At 30,000 cu the average rate is 12.0 percent and the marginal rate 20 percent. At 60,000 cu the average rate is 19.3 percent and the marginal rate 40 percent. The average rate rises with income, so the tax is progressive.',
    caption: 'The average tax rate rises with income: a progressive tax.' },
  { name: '03-cyclical-and-structural-deficit', after: '## 2. Fiscal policy calculations and concepts', svg: deficit(),
    alt: 'A bar split into two parts showing Country Ardan\'s budget deficit of 5.0 percent of GDP: a cyclical part of 1.5 percent that growth would close, and a structural part of 3.5 percent that needs discretionary tax rises or spending cuts.',
    caption: 'Only the cyclical part of a deficit closes as the economy recovers.' },
  { name: '04-monetary-policy-transmission', after: '## 3. Monetary policy transmission', svg: transmission(),
    alt: 'Flow diagram of monetary policy. A cut in the policy interest rate works through four channels: cheaper borrowing and less rewarding saving, falling mortgage payments, rising asset prices, and a depreciating currency. Together they shift aggregate demand right, raising real output and the price level.',
    caption: 'A rate cut shifts AD right through four channels.' },
];
