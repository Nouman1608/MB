// Figures for Edexcel A Level Accounting YAC11, Capital and revenue expenditure.
// Numbers are the lesson's own (Larch Bakery oven, roof and loft invoice, Error A and Error B).
import { C, svg, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-accounting-yac11-capital-and-revenue-expenditure';
const W = 900;
const wrap = (s, n) => { const L = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > n) { L.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) L.push(c); return L; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const fmt = (n) => n.toLocaleString('en-GB');

// ---------- 1. The two definitions ----------
function defs() {
  const o = [];
  const cols = [
    ['Capital expenditure', 'Spending to acquire a non-current asset, or to improve one so that it gives greater benefits than before.', ['Debited to a non-current asset account', 'Shown in the statement of financial position', 'Written off over its life by depreciation'], C.tealLight, C.tealDark, 40],
    ['Revenue expenditure', 'Spending on the day-to-day running of the business, including keeping assets in their present condition.', ['Debited to an expense account', 'Charged in the statement of profit or loss', 'Charged in full in the period'], C.cream, C.olive, 460],
  ];
  cols.forEach(([head, def, steps, fill, edge, x]) => {
    o.push(rect(x, 105, 400, 330, fill, edge, 3.5, 14));
    o.push(t(x + 200, 142, head, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    o.push(lines(x + 20, 176, wrap(def, 44), { size: 15.5 }, 21));
    steps.forEach((s, i) => {
      const y = 262 + i * 56;
      o.push(rect(x + 30, y, 340, 40, '#ffffff', edge, 2.5, 8));
      o.push(t(x + 200, y + 26, s, { size: 15, weight: 700, anchor: 'middle' }));
      if (i < 2) o.push(arrow(x + 200, y + 42, x + 200, y + 56, { w: 3 }));
    });
  });
  o.push(rect(40, 452, 820, 64, '#dfe9f6', C.blue, 3, 14));
  o.push(t(450, 481, 'The question is always about purpose:', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 504, 'does it create or improve a long-term resource, or use up a benefit in the current period?', { size: 16, anchor: 'middle' }));
  const n = note(40, 536, 820, [
    'Capital items are spread over the years that benefit; revenue items hit this year only.',
    'Classify by purpose, not by size.',
    ['A capital item is not charged in full when bought; it is depreciated.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 536 + n.height + 35, 'Capital and revenue expenditure', o.join('\n'));
}

// ---------- 2. Larch Bakery oven ----------
function oven() {
  const o = [];
  o.push(t(40, 100, 'Larch Bakery buys a new oven ($)', { size: 19, weight: 700 }));
  const rows = [
    ['Oven list price 30,000 less 10% trade discount', 27000, 'Capital'],
    ['Delivery', 600, 'Capital'],
    ['Installation and gas connection', 1400, 'Capital'],
    ['Test bake to check temperatures', 250, 'Capital'],
    ['Training two bakers to use it', 750, 'Revenue'],
    ['Advertising the new bread range', 1200, 'Revenue'],
  ];
  rows.forEach(([a, v, k], i) => {
    const y = 120 + i * 46;
    const cap = k === 'Capital';
    o.push(rect(40, y, 820, 38, cap ? C.tealLight : '#f3d9c8', cap ? C.tealDark : C.rust, 2, 8));
    o.push(t(58, y + 25, a, { size: 16 }));
    o.push(t(640, y + 25, fmt(v), { size: 17, weight: 700, anchor: 'end' }));
    o.push(t(840, y + 25, k, { size: 15, weight: 700, anchor: 'end', fill: cap ? C.tealDark : C.rust }));
  });
  const yb = 120 + 6 * 46 + 12;
  o.push(rect(40, yb, 400, 84, C.teal, C.tealDark, 3, 12));
  o.push(t(240, yb + 32, 'Oven recorded at', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(240, yb + 66, '$29,250', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(460, yb, 400, 84, '#f3d9c8', C.rust, 3, 12));
  o.push(t(660, yb + 32, 'Charged to profit this year', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(660, yb + 66, '$1,950', { size: 28, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(40, yb + 108, 820, [
    'Cost = everything needed to bring the asset to its location and condition for use.',
    'Training is revenue even though it relates to the new asset: it benefits the staff.',
    ['The asset is recorded at the price actually payable, after trade discount.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yb + 108 + n.height + 35, 'What counts as the cost of an asset', o.join('\n'));
}

// ---------- 3. Improvement or repair ----------
function repair() {
  const o = [];
  o.push(rect(40, 105, 400, 275, C.tealLight, C.tealDark, 3.5, 14));
  o.push(t(240, 140, 'Improvement: capital', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(240, 166, 'Beyond the original condition, if it:', { size: 15, anchor: 'middle', fill: C.muted, italic: true }));
  ['extends the useful life', 'increases capacity', 'improves quality of output', 'cuts running costs significantly'].forEach((s, i) => {
    o.push(rect(70, 180 + i * 40, 340, 32, '#ffffff', C.tealDark, 2, 8));
    o.push(t(240, 202 + i * 40, s, { size: 15.5, weight: 700, anchor: 'middle' }));
  });
  o.push(t(240, 362, 'Example: a larger engine to carry heavier loads', { size: 14, anchor: 'middle' }));
  o.push(rect(460, 105, 400, 275, C.cream, C.olive, 3.5, 14));
  o.push(t(660, 140, 'Repair: revenue', { size: 21, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(lines(660, 186, ['Restoring an asset to how it was,', 'however expensive, is revenue', 'expenditure.'], { size: 16, anchor: 'middle' }, 26));
  o.push(rect(490, 300, 340, 50, '#ffffff', C.olive, 2, 8));
  o.push(t(660, 321, 'Example: a $9,000 engine overhaul that', { size: 14, anchor: 'middle' }));
  o.push(t(660, 340, 'only returns a lorry to normal condition', { size: 14, anchor: 'middle' }));
  // split invoice
  o.push(t(40, 418, 'When one invoice covers both, split it: builder’s bill of $12,000', { size: 17, weight: 700 }));
  o.push(rect(40, 434, 300, 56, '#f3d9c8', C.rust, 3, 8));
  o.push(t(190, 458, 'Repairing damaged roof', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(190, 479, '$4,500 revenue', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(rect(340, 434, 520, 56, C.teal, C.tealDark, 3, 8));
  o.push(t(600, 458, 'Adding a storage loft', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(600, 479, '$7,500 capital', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(40, 516, 820, [
    'Spending on an existing asset is capital only if it improves it beyond its original condition.',
    'Test each invoice line separately.',
    ['Restoring an asset to how it was is always a repair.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 516 + n.height + 35, 'Improvement or repair?', o.join('\n'));
}

// ---------- 4. Errors across several years ----------
function errors() {
  const o = [];
  const k = 120 / 12000, zero = 292;
  const panels = [
    ['Error A: repair capitalised', '$6,000 repair debited to equipment; depreciation 1,200 a year', [4800, -1200, -1200, -1200, -1200], 40],
    ['Error B: machine expensed', '$15,000 machine charged to repairs; depreciation 3,000 a year', [-12000, 3000, 3000, 3000, 3000], 460],
  ];
  panels.forEach(([head, sub, vals, x]) => {
    o.push(rect(x, 100, 400, 390, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(x + 200, 130, head, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(lines(x + 200, 152, wrap(sub, 52), { size: 12.5, anchor: 'middle', fill: C.muted }, 16));
    o.push(line(x + 20, zero, x + 380, zero, C.ink, 2.5));
    vals.forEach((v, i) => {
      const bx = x + 36 + i * 68, h = Math.abs(v) * k;
      const over = v > 0;
      o.push(rect(bx, over ? zero - h : zero, 44, h, over ? C.teal : '#f3d9c8', over ? C.tealDark : C.rust, 2.5, 3));
      o.push(t(bx + 22, over ? zero - h - 8 : zero + h + 20, (over ? '+' : '−') + fmt(Math.abs(v)), { size: 14, weight: 700, anchor: 'middle', fill: over ? C.tealDark : C.rust }));
      o.push(t(bx + 22, 470, i === 0 ? 'Year 1' : 'Yr ' + (i + 1), { size: 13, anchor: 'middle', fill: C.muted }));
    });
    o.push(t(x + 24, 184, 'above the line: profit overstated', { size: 12.5, weight: 700, fill: C.tealDark }));
    o.push(t(x + 24, 202, 'below the line: profit understated', { size: 12.5, weight: 700, fill: C.rust }));
  });
  const n = note(40, 512, 820, [
    'Over five years the profit errors cancel, but every individual year is wrong.',
    'Error B also understates non-current assets by $12,000 at the end of Year 1.',
    ['State the effect on profit and on the statement of financial position.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 512 + n.height + 35, 'Effect on profit of a misclassification', o.join('\n'));
}

export const figures = [
  { name: '01-capital-vs-revenue', after: '## The two definitions', svg: defs(),
    alt: 'Two panels. Capital expenditure acquires or improves a non-current asset: debited to a non-current asset account, shown in the statement of financial position, written off by depreciation. Revenue expenditure is day-to-day running: debited to an expense account and charged in full in the statement of profit or loss. Below, the test is purpose.',
    caption: 'Capital and revenue expenditure: where each is recorded and how it is charged.' },
  { name: '02-oven-cost', after: '### Worked example 1: analysing a purchase', svg: oven(),
    alt: 'Larch Bakery oven payments: list price less 10 percent trade discount 27,000, delivery 600, installation 1,400 and test bake 250 are capital, giving an oven cost of 29,250 dollars. Training 750 and advertising 1,200 are revenue, 1,950 charged to profit.',
    caption: 'Capital items make up the oven’s cost; training and advertising are revenue.' },
  { name: '03-improvement-or-repair', after: '## Improvement or repair?', svg: repair(),
    alt: 'Improvement is capital if it extends useful life, increases capacity, improves quality or cuts running costs; restoring an asset to how it was is a repair and revenue. A 12,000 dollar builder’s bill splits into 4,500 revenue for roof repair and 7,500 capital for a storage loft.',
    caption: 'Improvement or repair, and how to split one invoice.' },
  { name: '04-misclassification-years', after: '## Worked example 2: errors across several years', svg: errors(),
    alt: 'Two bar charts of profit effects over five years. Error A, a 6,000 repair capitalised: profit overstated by 4,800 in year 1 and understated by 1,200 in each of years 2 to 5. Error B, a 15,000 machine expensed: profit understated by 12,000 in year 1 and overstated by 3,000 in each of years 2 to 5.',
    caption: 'Misclassification errors reverse over the asset’s life but distort every year.' },
];
