// Figures for Edexcel A Level Accounting YAC11, Accounting concepts and conventions.
// Every figure comes from the lesson's own tables and the Ravel Interiors worked example.
import { C, svg, t, arrow } from '../style.mjs';
import { line, rect, note, dot } from '../shapes.mjs';

export const slug = 'edexcel-a-level-accounting-yac11-accounting-concepts-and-conventions';
const W = 900;
const wrap = (s, n) => { const L = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > n) { L.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) L.push(c); return L; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');

// ---------- 1. The nine concepts ----------
function nine() {
  const o = [];
  const cards = [
    ['Going concern', 'Assume the business will continue for the foreseeable future', 'Cost less depreciation when closure is planned'],
    ['Prudence', 'Do not overstate assets or profit, or understate liabilities or expenses', 'Inventory above its net realisable value'],
    ['Accruals', 'Match income and expenses to the period they relate to', 'Rent received in advance counted as this year’s income'],
    ['Consistency', 'Use the same policies from period to period', 'Changing depreciation method each year to improve profit'],
    ['Historic cost', 'Record assets at the price paid', 'Revaluing inventory to selling price'],
    ['Materiality', 'Strict treatment only where an item could affect users’ decisions', 'Capitalising a $40 calculator'],
    ['Money measurement', 'Record only items that can be measured reliably in money', 'Adding a value for staff loyalty'],
    ['Realisation', 'Recognise revenue when goods or services are provided and the right to payment arises', 'Goods on sale or return recorded as sales'],
    ['Business entity', 'Record only the business’s transactions', 'Owner’s private bills paid as business expenses'],
  ];
  const fills = [[C.tealLight, C.tealDark], [C.cream, C.olive], ['#dfe9f6', C.blue]];
  cards.forEach(([name, rule, breach], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 40 + col * 280, y = 100 + row * 195, w = 260, h = 180;
    const [fill, edge] = fills[Math.floor(i / 3)];
    o.push(rect(x, y, w, h, fill, edge, 3, 12));
    o.push(t(x + 14, y + 30, name, { size: 19, weight: 700, fill: edge }));
    o.push(lines(x + 14, y + 56, wrap(rule, 33), { size: 14.5 }, 19));
    o.push(t(x + 14, y + 118, 'Typical breach', { size: 13, weight: 700, fill: C.rust }));
    o.push(lines(x + 14, y + 138, wrap(breach, 33), { size: 14.5, fill: C.muted }, 19));
  });
  const n = note(40, 100 + 3 * 195 + 5, 820, [
    'Each concept has one rule and one typical way of breaking it.',
    'In an exam, name one concept per item and match it to the scenario.',
    ['Define the concept, then apply it to the item in the question.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 100 + 3 * 195 + 5 + n.height + 35, 'Nine accounting concepts and conventions', o.join('\n'));
}

// ---------- 2. Draft profit bridge ----------
function bridge() {
  const o = [];
  const zero = 640, k = 150 / 1100;
  o.push(t(40, 100, 'Ravel Interiors: correcting a draft profit ($)', { size: 19, weight: 700 }));
  o.push(rect(40, 118, 820, 56, C.cream, C.olive, 3, 10));
  o.push(t(60, 152, 'Draft profit for the year', { size: 20, weight: 700 }));
  o.push(t(840, 152, '38,400', { size: 22, weight: 700, anchor: 'end' }));
  const rows = [
    ['1  Owner’s private car insurance charged', 'Business entity', 1100],
    ['2  Sale or return recorded as a sale', 'Realisation (inventory at cost: prudence)', -1000],
    ['3  Rent received for next year', 'Accruals', -900],
    ['4  Calculator capitalised', 'Materiality', -40],
    ['5  Damaged inventory above NRV', 'Prudence', -900],
  ];
  const y0 = 200;
  o.push(line(zero, y0 - 6, zero, y0 + rows.length * 62 - 8, C.ink, 2.5));
  o.push(t(zero - 8, y0 - 12, 'profit falls', { size: 13, anchor: 'end', fill: C.rust, weight: 700 }));
  o.push(t(zero + 8, y0 - 12, 'profit rises', { size: 13, fill: C.tealDark, weight: 700 }));
  rows.forEach(([a, b, v], i) => {
    const y = y0 + i * 62;
    o.push(t(40, y + 20, a, { size: 16, weight: 700 }));
    o.push(t(40, y + 42, b, { size: 14, fill: C.muted }));
    const len = Math.max(6, Math.abs(v) * k);
    if (v > 0) {
      o.push(rect(zero, y + 6, len, 34, C.teal, C.tealDark, 2.5, 4));
      o.push(t(zero + len + 10, y + 30, '+' + v.toLocaleString('en-GB'), { size: 18, weight: 700, fill: C.tealDark }));
    } else {
      o.push(rect(zero - len, y + 6, len, 34, '#f3d9c8', C.rust, 2.5, 4));
      o.push(t(zero - len - 10, y + 30, '−' + Math.abs(v).toLocaleString('en-GB'), { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
    }
  });
  const yb = y0 + rows.length * 62 + 4;
  o.push(rect(40, yb, 820, 56, C.teal, C.tealDark, 3, 10));
  o.push(t(60, yb + 35, 'Corrected profit', { size: 20, weight: 700 }));
  o.push(t(840, yb + 35, '36,660', { size: 22, weight: 700, anchor: 'end' }));
  const n = note(40, yb + 80, 820, [
    'Start from the draft figure, list each adjustment with + or −, and name the concept beside it.',
    'Item 2 needs two adjustments: sales and receivables fall by 3,000, inventory rises by 2,000.',
    ['Item 3 becomes a current liability of 900 (other payables).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yb + 80 + n.height + 35, 'Correcting a draft profit for five breaches', o.join('\n'));
}

// ---------- 3. When concepts conflict ----------
function conflict() {
  const o = [];
  const rows = [
    ['Prudence', 'Accruals', 'Where doubt about future revenue is serious, prudence usually wins and the cost is expensed.'],
    ['Prudence', 'Consistency', 'A change of policy is acceptable if it gives a more appropriate view and its effect is disclosed.'],
    ['Historic cost', 'Relevance', 'Land at its original cost is objective but may be far below today’s value, so less useful to a lender.'],
    ['Prudence', 'Neutrality', 'Prudence does not allow deliberate understatement; excessive allowances mislead as much as overstatement.'],
    ['Materiality', 'Completeness', 'Expensing small items keeps records simple, but some long-lasting items are not shown as assets.'],
  ];
  rows.forEach(([a, b, res], i) => {
    const y = 105 + i * 82;
    o.push(rect(40, y, 150, 56, C.tealLight, C.tealDark, 3, 12));
    o.push(t(115, y + 35, a, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(dot(215, y + 28, C.mustard, 15));
    o.push(t(215, y + 33, 'v', { size: 15, weight: 700, anchor: 'middle' }));
    o.push(rect(240, y, 150, 56, C.cream, C.olive, 3, 12));
    o.push(t(315, y + 35, b, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(arrow(396, y + 28, 424, y + 28, { w: 3 }));
    o.push(lines(436, y + 22, wrap(res, 54), { size: 15 }, 21));
  });
  const n = note(40, 105 + 5 * 82 + 5, 820, [
    'Explaining the tension between two concepts is good analysis.',
    'Prudence is not permission to understate profit.',
    ['Consistency does not forbid a justified, disclosed change.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 105 + 5 * 82 + 5 + n.height + 35, 'When concepts pull in different directions', o.join('\n'));
}

// ---------- 4. IAS links ----------
function ias() {
  const o = [];
  const rows = [
    ['IAS 1', 'Presentation of Financial Statements', 'Required statements and their content', 'Going concern, accruals basis, materiality, consistency of presentation'],
    ['IAS 2', 'Inventories', 'Measuring inventory at the lower of cost and net realisable value', 'Prudence, historic cost'],
    ['IAS 8', 'Accounting Policies, Changes in Accounting Estimates and Errors', 'Selecting and changing policies, correcting errors', 'Consistency'],
    ['IAS 16', 'Property, Plant and Equipment', 'Cost of non-current assets and their depreciation', 'Historic cost, accruals'],
  ];
  o.push(t(160, 104, 'Standard', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 104, 'What it covers', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(745, 104, 'Concepts it puts into practice', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  rows.forEach(([code, name, cov, con], i) => {
    const y = 116 + i * 100;
    o.push(rect(40, y, 240, 86, C.tealLight, C.tealDark, 3, 12));
    o.push(t(56, y + 28, code, { size: 20, weight: 700, fill: C.tealDark }));
    o.push(lines(56, y + 50, wrap(name, 34), { size: 12.5 }, 17));
    o.push(arrow(284, y + 43, 312, y + 43, { w: 3 }));
    o.push(rect(316, y, 270, 86, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(lines(330, y + 32, wrap(cov, 32), { size: 15 }, 20));
    o.push(arrow(590, y + 43, 618, y + 43, { w: 3 }));
    o.push(rect(622, y, 238, 86, C.cream, C.olive, 3, 12));
    o.push(lines(636, y + 32, wrap(con, 27), { size: 15, weight: 700 }, 20));
  });
  const n = note(40, 116 + 4 * 100 + 4, 820, [
    'IAS set out how transactions are recognised, measured and presented.',
    'Examiners use IAS terms such as “trade receivables”, not “debtors”.',
    ['Quote a standard only for a rule you are sure it contains.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 116 + 4 * 100 + 4 + n.height + 35, 'International Accounting Standards and the concepts', o.join('\n'));
}

export const figures = [
  { name: '01-nine-concepts', after: '## The nine in one table', svg: nine(),
    alt: 'Nine cards, one for each concept or convention: going concern, prudence, accruals, consistency, historic cost, materiality, money measurement, realisation and business entity. Each shows a one-line rule and a typical breach, such as capitalising a 40 dollar calculator for materiality.',
    caption: 'The nine concepts: one rule and one typical breach each.' },
  { name: '02-draft-profit-bridge', after: '## Worked example: correcting a draft profit', svg: bridge(),
    alt: 'Bridge from a draft profit of 38,400 dollars to a corrected profit of 36,660 dollars. Private insurance adds 1,100, the sale or return error takes off 1,000, rent received in advance takes off 900, the calculator takes off 40 and damaged inventory takes off 900.',
    caption: 'Five breaches turn a draft profit of 38,400 into a corrected 36,660.' },
  { name: '03-concepts-conflict', after: '## When concepts conflict', svg: conflict(),
    alt: 'Five pairs of concepts that conflict: prudence and accruals, prudence and consistency, historic cost and relevance, prudence and neutrality, and materiality and completeness, each with how the tension is usually resolved.',
    caption: 'Five conflicts between concepts and how each is resolved.' },
  { name: '04-ias-links', after: '## 1.1.10 International Accounting Standards', svg: ias(),
    alt: 'Four standards with what they cover and the concepts they put into practice: IAS 1 presentation of financial statements, IAS 2 inventories, IAS 8 accounting policies and errors, and IAS 16 property, plant and equipment.',
    caption: 'Four standards and the concepts each puts into practice.' },
];
