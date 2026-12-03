// Figures for Cambridge A Level Accounting 9706, 1.1 Types of business entity.
// Numbers are the lesson's own (Ade and Bea 120,000 / 75,000; Ravi's overdraft 240 against loan 1,440).
import { C, svg, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-a-level-accounting-9706-types-of-business-entity';
const W = 900;
const f0 = (v) => v.toLocaleString('en-GB');
// Wrap a string into lines of at most n characters.
function wrap(s, n) {
  const out = []; let ln = '';
  s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; });
  out.push(ln.trim());
  return out;
}

// ---------- 1. Comparing the three entities ----------
function compare() {
  const o = [];
  const cols = [
    ['Sole trader', C.tealLight, C.tealDark, ['One owner', 'Not separate from the owner in law', 'Unlimited liability', 'Ends if the owner dies or retires']],
    ['Partnership', C.cream, C.olive, ['Usually two or more partners', 'Not separate from the partners in law', 'Unlimited, and partners are jointly liable', 'Changes when a partner joins, leaves or dies']],
    ['Limited company', '#dfe9f6', C.blue, ['Shareholders; directors manage', 'A separate legal entity', 'Limited to the amount agreed for shares', 'Continues despite changes in shareholders']],
  ];
  const rows = ['Ownership', 'Legal form', 'Liability', 'Continuity'];
  cols.forEach(([name, fill, edge, cells], i) => {
    const x = 50 + i * 275, w = 250;
    o.push(rect(x, 110, w, 440, fill, edge, 3.5, 16));
    o.push(t(x + w / 2, 150, name, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    cells.forEach((c, k) => {
      const y = 190 + k * 88;
      o.push(t(x + 18, y, rows[k].toUpperCase(), { size: 12, weight: 700, fill: C.muted }));
      wrap(c, 25).forEach((l, m) => o.push(t(x + 18, y + 24 + m * 21, l, { size: 16, weight: k === 2 ? 700 : 400 })));
    });
  });
  const n = note(50, 580, 800, [
    'The business entity concept separates owner and business for accounting in every case.',
    'In law only a company is separate, so creditors of a sole trader can still claim private assets.',
  ]);
  o.push(n.svg);
  return svg(W, 580 + n.height + 40, 'Three types of business entity', o.join('\n'));
}

// ---------- 2. Who pays when the business fails ----------
function failure() {
  const o = [];
  const sc = 600 / 120000, x0 = 150;
  o.push(t(60, 168, 'Owed to creditors', { size: 16, weight: 700 }));
  o.push(rect(x0 + 120, 140, 120000 * sc, 44, '#f3d9c8', C.rust, 3, 4));
  o.push(t(x0 + 120 + 300, 169, '120,000', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(60, 238, 'Assets raise', { size: 16, weight: 700 }));
  o.push(rect(x0 + 120, 210, 75000 * sc, 44, C.tealLight, C.tealDark, 3, 4));
  o.push(t(x0 + 120 + 75000 * sc / 2, 239, '75,000', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(x0 + 120 + 75000 * sc, 210, 45000 * sc, 44, '#ffffff', C.rust, 3, 4));
  o.push(t(x0 + 120 + 75000 * sc + 45000 * sc / 2, 239, '45,000', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(x0 + 120 + 75000 * sc + 45000 * sc / 2, 280, 'shortfall', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  const cards = [
    ['If a partnership (Ade and Bea)', ['Liability is unlimited and joint.', 'Creditors can claim the 45,000', 'from the partners’ private assets.', 'If Bea has none, Ade may pay it all.'], C.cream, C.olive],
    ['If a limited company', ['Shareholders lose only what they', 'invested in shares.', 'The creditors bear the 45,000 loss,', 'unless they had security or guarantees.'], '#dfe9f6', C.blue],
  ];
  cards.forEach(([title, ls, fill, edge], i) => {
    const x = 50 + i * 410, w = 390;
    o.push(arrow(450, 292, x + w / 2, 328, { color: edge, w: 3 }));
    o.push(rect(x, 334, w, 170, fill, edge, 3.5, 16));
    o.push(t(x + w / 2, 368, title, { size: 19, weight: 700, anchor: 'middle', fill: edge }));
    ls.forEach((l, k) => o.push(t(x + w / 2, 400 + k * 26, l, { size: 16, anchor: 'middle' })));
  });
  const n = note(50, 530, 800, [
    'Shortfall = 120,000 − 75,000 = 45,000.',
    ['The form of the business decides who bears the loss: owners or creditors.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 40, 'Who pays when the business fails?', o.join('\n'));
}

// ---------- 3. Matching finance to need ----------
function matching() {
  const o = [];
  // left: inventory 6,000 for four months
  o.push(rect(50, 110, 400, 330, C.tealLight, C.tealDark, 3.5, 16));
  o.push(t(250, 146, 'Inventory: 6,000 for 4 months', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const base = 390, sc = 190 / 1440;
  o.push(line(80, base, 420, base, C.ink, 2.5));
  o.push(rect(110, base - 240 * sc, 110, 240 * sc, C.cream, C.olive, 3, 4));
  o.push(t(165, base - 240 * sc - 10, '240', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(165, base + 22, 'Overdraft', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(165, base + 40, '12% for 4 months', { size: 12, anchor: 'middle', fill: C.muted }));
  o.push(rect(280, base - 1440 * sc, 110, 1440 * sc, '#f3d9c8', C.rust, 3, 4));
  o.push(t(335, base - 1440 * sc - 10, '1,440', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(335, base + 22, '3-year loan', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(335, base + 40, '8% for 3 years', { size: 12, anchor: 'middle', fill: C.muted }));
  o.push(t(250, 132 + 0, '', { size: 1 }));
  // right: van
  o.push(rect(470, 110, 380, 330, '#dfe9f6', C.blue, 3.5, 16));
  o.push(t(660, 146, 'Delivery van: 20,000 for 5 years', { size: 19, weight: 700, anchor: 'middle', fill: C.blue }));
  [['Secured loan', 'long-term need, lower rate'], ['Payment by instalments', 'asset now, paid over time'], ['Leasing', 'if he prefers not to own it,', 'or wants maintenance included']].forEach((c, i) => {
    const y = 176 + i * 88;
    o.push(rect(490, y, 340, 78, '#ffffff', C.blue, 2.5, 10));
    o.push(t(660, y + 26, c[0], { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
    c.slice(1).forEach((l, k) => o.push(t(660, y + 48 + k * 17, l, { size: 14, anchor: 'middle' })));
  });
  const n = note(50, 470, 800, [
    'Overdraft interest: 6,000 × 12% × 4/12 = 240. A 3-year loan costs 6,000 × 8% × 3 = 1,440.',
    'Match the term of the finance to the life of the need: an overdraft for the van risks early withdrawal.',
    ['Trade credit has a cost too: skipping a 2% discount on an invoice of 4,800 gives up 96.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Matching finance to need: Ravi', o.join('\n'));
}

export const figures = [
  { name: '01-three-entities', after: '## Comparing the three entities', svg: compare(),
    alt: 'Three panels comparing a sole trader, a partnership and a limited company on ownership, legal form, liability and continuity. Sole traders and partnerships are not separate from their owners in law and have unlimited liability; a limited company is a separate legal entity with liability limited to the amount agreed for shares.',
    caption: 'Only a limited company is separate in law; its owners have limited liability.' },
  { name: '02-who-pays-on-failure', after: '### Worked example 1: who pays when the business fails?', svg: failure(),
    alt: 'A business owes creditors 120,000 but its assets raise only 75,000, leaving a shortfall of 45,000. In a partnership the creditors can claim the 45,000 from the partners’ private assets; in a limited company the shareholders lose only their investment and the creditors bear the loss.',
    caption: 'Unlimited liability puts the shortfall on the partners; limited liability puts it on creditors.' },
  { name: '03-matching-finance', after: '### Worked example 3: matching finance to need', svg: matching(),
    alt: 'Ravi needs 6,000 for four months for inventory: an overdraft costs 240 interest while a three-year loan costs 1,440. For a 20,000 delivery van lasting five years, a secured loan or payment by instalments matches the life of the asset, and leasing is an alternative.',
    caption: 'Short-term needs suit short-term finance; long-term assets suit long-term finance.' },
];
