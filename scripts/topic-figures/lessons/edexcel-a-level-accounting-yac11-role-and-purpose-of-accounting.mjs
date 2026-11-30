// Figures for Edexcel A Level Accounting YAC11, Role and purpose of accounting.
// Content is the lesson's own tables and the Kestrel Crafts van example.
import { C, svg, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-accounting-yac11-role-and-purpose-of-accounting';
const W = 900;
const wrap = (s, n) => { const L = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > n) { L.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) L.push(c); return L; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');

// ---------- 1. Record, analyse, communicate ----------
function ral() {
  const o = [];
  const steps = [
    ['Record', 'Each transaction is entered in the books of prime entry and the ledger using double entry', 'Bookkeeper', C.tealLight, C.tealDark],
    ['Analyse', 'Balances are summarised into a trial balance, adjusted and turned into totals, comparisons and ratios', 'Accountant', C.cream, C.olive],
    ['Communicate', 'Results are presented in financial statements and reports that suit the reader', 'Accountant', '#dfe9f6', C.blue],
  ];
  steps.forEach(([name, what, who, fill, edge], i) => {
    const x = 40 + i * 285, w = 250;
    o.push(rect(x, 110, w, 220, fill, edge, 3.5, 14));
    o.push(t(x + w / 2, 150, name, { size: 24, weight: 700, anchor: 'middle', fill: edge }));
    o.push(lines(x + 18, 190, wrap(what, 30), { size: 15 }, 22));
    o.push(rect(x + 18, 280, w - 36, 34, '#ffffff', edge, 2, 8));
    o.push(t(x + w / 2, 303, 'Usually: ' + who, { size: 15, weight: 700, anchor: 'middle' }));
    if (i < 2) o.push(arrow(x + w + 4, 220, x + w + 31, 220, { w: 3.5 }));
  });
  // brackets
  o.push(line(40, 352, 290, 352, C.tealDark, 4));
  o.push(t(165, 378, 'Bookkeeping', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(line(40, 396, 860, 396, C.ink, 4));
  o.push(t(450, 424, 'Accounting: includes bookkeeping but goes further, turning records into information', { size: 17, weight: 700, anchor: 'middle' }));
  const n = note(40, 450, 820, [
    'A business with perfect books but no analysis knows what happened, not what it means.',
    'The three verbs in outcome 1.1.1 describe a sequence.',
    ['Do not treat bookkeeping and accounting as the same thing.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 35, 'Record, analyse, communicate', o.join('\n'));
}

// ---------- 2. Financial vs management accounting ----------
function fm() {
  const o = [];
  o.push(rect(190, 100, 330, 46, C.tealLight, C.tealDark, 3, 10));
  o.push(t(355, 130, 'Financial accounting (1.1.1)', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(530, 100, 330, 46, C.cream, C.olive, 3, 10));
  o.push(t(695, 130, 'Management accounting (1.1.2)', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
  const rows = [
    ['Main users', 'Mainly external: owners, lenders, suppliers, tax authorities', 'Internal: managers'],
    ['Content', 'Financial statements of the whole business', 'Costings, budgets, forecasts, product or department figures'],
    ['Time focus', 'Past periods', 'Past results used to plan the future'],
    ['Format', 'Standard formats; IAS terms', 'Whatever helps the decision'],
    ['Frequency', 'Usually annual', 'As often as managers need'],
  ];
  rows.forEach(([a, b, c], i) => {
    const y = 156 + i * 66;
    o.push(rect(40, y, 140, 58, '#ffffff', C.panelEdge, 2, 10));
    o.push(t(110, y + 35, a, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(rect(190, y, 330, 58, '#ffffff', C.tealDark, 2, 10));
    o.push(lines(204, y + 26, wrap(b, 38), { size: 14.5 }, 19));
    o.push(rect(530, y, 330, 58, '#ffffff', C.olive, 2, 10));
    o.push(lines(544, y + 26, wrap(c, 38), { size: 14.5 }, 19));
  });
  const yn = 156 + 5 * 66 + 6;
  const n = note(40, yn, 820, [
    'Accounting serves two broad audiences, and the two outcomes line up with them.',
    'In a small sole trader business the owner is both main external user and manager.',
    ['The same figures then serve both purposes.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'Financial and management accounting', o.join('\n'));
}

// ---------- 3. Useful information ----------
function useful() {
  const o = [];
  const q = [
    ['Relevant', 'Helps the user’s decision'],
    ['Reliable', 'Free from material error and bias; checkable to documents'],
    ['Comparable', 'Same basis over time and between businesses'],
    ['Understandable', 'Clear, using standard terms'],
    ['Timely', 'Available while it can still influence the decision'],
  ];
  const fills = [[C.tealLight, C.tealDark], [C.cream, C.olive], ['#dfe9f6', C.blue], [C.tealLight, C.tealDark], [C.cream, C.olive]];
  q.forEach(([a, b], i) => {
    const x = 40 + i * 166, w = 154;
    const [fill, edge] = fills[i];
    o.push(rect(x, 105, w, 168, fill, edge, 3, 12));
    o.push(t(x + w / 2, 138, a, { size: 17, weight: 700, anchor: 'middle', fill: edge }));
    o.push(lines(x + w / 2, 170, wrap(b, 17), { size: 14, anchor: 'middle' }, 19));
  });
  o.push(t(450, 308, 'These qualities can pull against each other', { size: 18, weight: 700, anchor: 'middle' }));
  const tr = [
    ['Timely', 'Reliable', 'Figures produced quickly may contain more estimates.'],
    ['Reliable', 'Relevant', 'Historic cost figures come from invoices, but may be less relevant when prices have changed.'],
  ];
  tr.forEach(([a, b, txt], i) => {
    const y = 328 + i * 76;
    o.push(rect(40, y, 130, 56, '#ffffff', C.tealDark, 2.5, 10));
    o.push(t(105, y + 34, a, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(190, y + 36, '↔', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(rect(210, y, 130, 56, '#ffffff', C.olive, 2.5, 10));
    o.push(t(275, y + 34, b, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(lines(362, y + 24, wrap(txt, 52), { size: 15 }, 21));
  });
  const n = note(40, 490, 820, [
    'Recognising trade-offs between qualities is a source of evaluation marks.',
    'Link each quality to the user’s decision in the scenario.',
    ['Information that arrives too late, or cannot be checked, helps no one.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 35, 'What makes accounting information useful', o.join('\n'));
}

// ---------- 4. Van: buy or hire ----------
function van() {
  const o = [];
  o.push(rect(40, 100, 820, 56, C.cream, C.olive, 3, 12));
  o.push(t(450, 124, 'Kestrel Crafts: hire a van for $7,200 a year, or buy one for $24,000?', { size: 16.5, weight: 700, anchor: 'middle' }));
  o.push(t(450, 146, 'Expected life 4 years, residual value $4,000, running costs the same either way', { size: 14, anchor: 'middle', fill: C.muted }));
  const k = 420 / 7200;
  o.push(t(60, 196, 'Annual hire charge', { size: 16, weight: 700 }));
  o.push(rect(60, 206, 7200 * k, 32, '#f3d9c8', C.rust, 2.5, 4));
  o.push(t(60 + 7200 * k + 12, 230, '$7,200', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(60, 272, 'Annual depreciation if bought: (24,000 − 4,000) ÷ 4', { size: 16, weight: 700 }));
  o.push(rect(60, 282, 5000 * k, 32, C.teal, C.tealDark, 2.5, 4));
  o.push(t(60 + 5000 * k + 12, 306, '$5,000', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(rect(640, 196, 220, 122, C.tealLight, C.tealDark, 3, 14));
  o.push(t(750, 226, 'Buying improves', { size: 15.5, weight: 700, anchor: 'middle' }));
  o.push(t(750, 252, 'annual profit by', { size: 15.5, weight: 700, anchor: 'middle' }));
  o.push(t(750, 292, '$2,200', { size: 30, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(40, 340, 820, 130, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(60, 370, 'What the figures do not settle', { size: 17, weight: 700, fill: C.rust }));
  ['Buying uses $24,000 of cash at once, which might be needed for inventory.', 'The business takes the risk of breakdowns and of the van being worth less than $4,000.', 'Hiring allows a larger van at short notice.'].forEach((s, i) => {
    o.push(t(76, 400 + i * 26, '•  ' + s, { size: 15.5 }));
  });
  const n = note(40, 494, 820, [
    'Managers use accounting information to plan, control and decide.',
    'A manager combines the figures with non-financial points before deciding.',
    ['An answer that shows both the figures and their limits is what “evaluate” requires.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 494 + n.height + 35, 'A decision supported by accounting information', o.join('\n'));
}

export const figures = [
  { name: '01-record-analyse-communicate', after: '## Bookkeeping and accounting', svg: ral(),
    alt: 'Three stages: record (transactions entered in books of prime entry and the ledger, usually by a bookkeeper), analyse (balances summarised, adjusted and turned into totals, comparisons and ratios, usually by an accountant) and communicate (results presented in financial statements and reports). Bookkeeping is the recording stage; accounting includes it but goes further.',
    caption: 'Bookkeeping is the recording stage; accounting turns records into information.' },
  { name: '02-financial-vs-management', after: '## Financial accounting and management accounting', svg: fm(),
    alt: 'Comparison table of financial accounting and management accounting by main users, content, time focus, format and frequency. Financial accounting is mainly external, past periods, standard formats and usually annual; management accounting is internal, used to plan the future, in any helpful format and as often as managers need.',
    caption: 'Financial and management accounting compared.' },
  { name: '03-useful-information', after: '## What makes accounting information useful', svg: useful(),
    alt: 'Five qualities of useful information: relevant, reliable, comparable, understandable and timely. Two trade-offs: timely against reliable, because quick figures contain more estimates; and reliable against relevant, because historic cost figures come from invoices but may be less relevant when prices have changed.',
    caption: 'Five qualities of useful information, and where they conflict.' },
  { name: '04-buy-or-hire-van', after: '## 1.1.2 Accounting information as an aid to management', svg: van(),
    alt: 'Kestrel Crafts hire charge of 7,200 dollars a year compared with annual depreciation of 5,000 dollars if a 24,000 dollar van with residual value 4,000 and life 4 years is bought, so buying improves profit by 2,200 a year. Cash use, breakdown risk and flexibility are not settled by the figures.',
    caption: 'The figures favour buying by $2,200 a year, but do not settle the decision.' },
];
