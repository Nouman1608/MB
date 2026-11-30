// Figures for AQA AS Business 7137, 3.1.2 Forms of business and stakeholders.
// Numbers are the lesson's own: Ardmore Retail plc 25m shares, 320p -> 250p, dividend 8p, total dividend £2m;
// Penwith Packaging stakeholder table; the liability/profit rows of the comparison grid.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note, line } from '../shapes.mjs';

export const slug = 'aqa-as-level-business-7137-forms-of-business-and-stakeholders';
const W = 900;

// 1. Ardmore: price falls, yield rises, market cap falls
function ardmore() {
  const o = [];
  o.push(t(450, 100, 'Ardmore Retail plc: 25 million shares, dividend stays at 8p', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const cols = [
    ['Before', 'Share price 320p', '2.5%', '£80 million', '8 × 100 ÷ 320', '25,000,000 × £3.20', C.tealLight, C.tealDark],
    ['After weak results', 'Share price 250p', '3.2%', '£62.5 million', '8 × 100 ÷ 250', '25,000,000 × £2.50', '#f3d9c8', C.rust],
  ];
  cols.forEach(([name, price, y, mc, fy, fm, fill, edge], i) => {
    const x = 50 + i * 440;
    o.push(rect(x, 120, 360, 280, fill, edge, 3.5, 16));
    o.push(t(x + 180, 154, name, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 180, 182, price, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(rect(x + 20, 202, 320, 88, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(t(x + 36, 228, 'Dividend yield', { size: 15, weight: 700, fill: C.muted }));
    o.push(t(x + 36, 262, y, { size: 30, weight: 700, fill: edge }));
    o.push(t(x + 324, 228, fy, { size: 15, anchor: 'end', fill: C.muted }));
    o.push(rect(x + 20, 300, 320, 88, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(t(x + 36, 326, 'Market capitalisation', { size: 15, weight: 700, fill: C.muted }));
    o.push(t(x + 36, 360, mc, { size: 30, weight: 700, fill: edge }));
    o.push(t(x + 324, 326, fm, { size: 15, anchor: 'end', fill: C.muted }));
  });
  o.push(arrow(414, 260, 486, 260, { w: 4 }));
  const n = note(50, 430, 800, [
    'Dividend per share = £2,000,000 ÷ 25,000,000 = 8p.',
    'The yield rose because the price fell, not because Ardmore pays more.',
    ['Shareholders have lost £17.5 million of value in total, and a takeover is more likely.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'Reading yield and market capitalisation together', o.join('\n'));
}

// 2. Penwith Packaging stakeholders
function stakeholders() {
  const o = [];
  o.push(rect(300, 100, 300, 56, C.cream, C.olive, 3.5, 14));
  o.push(t(450, 124, 'Penwith Packaging', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(450, 146, 'automates its warehouse', { size: 16, anchor: 'middle' }));
  const groups = [
    ['INTERNAL', C.tealLight, C.tealDark, 50, [
      ['Shareholders', 'Lower costs may raise profit and dividends'],
      ['Employees', 'Some jobs lost; others may be retrained']]],
    ['EXTERNAL', '#dfe9f6', C.blue, 330, [
      ['Customers', 'Faster, more accurate deliveries, perhaps lower prices'],
      ['Suppliers', 'The machine supplier gains an order; others are unaffected'],
      ['Bank (creditor)', 'Gains interest if it lends for the machines, but takes on risk'],
      ['Community', 'Fewer local jobs, less spending in local shops'],
      ['Government', 'Possibly more tax from profits; possibly extra spending on support']]],
  ];
  const wrapTxt = (x, y, s, max) => {
    let ln = '', yy = y;
    s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > max) { o.push(t(x, yy, ln.trim(), { size: 14 })); ln = w; yy += 18; } else ln += ' ' + w; });
    o.push(t(x, yy, ln.trim(), { size: 14 }));
  };
  groups.forEach(([name, fill, edge, x, rows]) => {
    const w = name === 'INTERNAL' ? 270 : 520;
    o.push(t(x + w / 2, 196, name, { size: 18, weight: 700, anchor: 'middle', fill: edge }));
    rows.forEach(([who, what], j) => {
      const external = name === 'EXTERNAL';
      const cw = external ? 255 : 250, ch = 78;
      const rx = external ? x + (j % 2) * 265 : x;
      const ry = external ? 212 + Math.floor(j / 2) * 88 : 212 + j * 88;
      o.push(rect(rx, ry, cw, ch, fill, edge, 3, 10));
      o.push(t(rx + 12, ry + 22, who, { size: 16, weight: 700, fill: edge }));
      wrapTxt(rx + 12, ry + 42, what, external ? 38 : 32);
    });
  });
  o.push(line(310, 190, 310, 480, C.panelEdge, 2));
  const n = note(50, 500, 800, [
    'Shareholders are internal stakeholders in the specification, not external.',
    'Pick the two most affected groups (here shareholders and employees), explain the conflict,',
    ['then say how to reduce the harm, for example through retraining or redeployment.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'One decision, many stakeholders', o.join('\n'));
}

// 3. Liability and profit distribution across forms
function forms() {
  const o = [];
  const head = ['', 'Liability', 'Distribution of profits'];
  const rows = [
    ['Sole trader', 'Unlimited', 'All to the owner'],
    ['Ltd', 'Limited', 'Dividends to shareholders'],
    ['plc', 'Limited', 'Dividends to shareholders'],
    ['Co-operative', 'Usually limited if registered as a society or company', 'Shared among members, often by how much they use or work in it'],
    ['Social enterprise', 'Usually limited if incorporated', 'Mainly reinvested in the social aim'],
  ];
  const xs = [50, 230, 520], ws = [170, 280, 330];
  head.forEach((h, i) => { if (h) o.push(t(xs[i] + 12, 130, h, { size: 17, weight: 700, fill: C.muted })); });
  rows.forEach((r, j) => {
    const y = 146 + j * 66;
    const unl = j === 0;
    r.forEach((c, i) => {
      const fill = i === 0 ? C.cream : unl && i === 1 ? '#f3d9c8' : C.tealLight;
      const edge = i === 0 ? C.olive : unl && i === 1 ? C.rust : C.tealDark;
      o.push(rect(xs[i], y, ws[i], 58, fill, edge, 2.5, 10));
      const max = i === 0 ? 20 : i === 1 ? 34 : 38;
      const words = c.split(' '); let ln = '', lines = [];
      words.forEach((w) => { if ((ln + ' ' + w).trim().length > max) { lines.push(ln.trim()); ln = w; } else ln += ' ' + w; });
      lines.push(ln.trim());
      const y0 = y + (lines.length === 1 ? 35 : 25);
      lines.forEach((s, k) => o.push(t(xs[i] + 12, y0 + k * 19, s, { size: 15, weight: i === 0 ? 700 : 400 })));
    });
  });
  const n = note(50, 490, 800, [
    'Unlimited liability: personal possessions can be taken to pay the business’s debts.',
    'Limited liability: shareholders can lose only what they have invested.',
    ['Limited liability encourages investment, but suppliers and lenders bear more of the risk.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Liability and profits across the forms of business', o.join('\n'));
}

export const figures = [
  { name: '01-yield-and-market-cap', after: '### Worked example: interpreting the figures', svg: ardmore(),
    alt: 'Ardmore Retail plc has 25 million shares and an 8p dividend. At 320p the dividend yield is 2.5 percent and market capitalisation is 80 million pounds. After the price falls to 250p the yield is 3.2 percent and market capitalisation 62.5 million pounds, a loss of 17.5 million pounds.',
    caption: 'A falling share price raises the yield but lowers market capitalisation.' },
  { name: '02-stakeholder-impact', after: '### Impact of business activity on stakeholders', svg: stakeholders(),
    alt: 'Penwith Packaging automates its warehouse. Internal stakeholders: shareholders may gain higher profit and dividends; some employees lose jobs while others are retrained. External: customers get faster deliveries, the machine supplier gains an order, the bank gains interest but takes risk, the community loses local jobs, the government may gain tax or spend more on support.',
    caption: 'One decision traced through internal and external stakeholders.' },
  { name: '03-liability-and-profits', after: '## Unlimited and limited liability', svg: forms(),
    alt: 'Table comparing five forms of business. Sole trader: unlimited liability, all profit to the owner. Ltd and plc: limited liability, dividends to shareholders. Co-operative: usually limited, profits shared among members. Social enterprise: usually limited if incorporated, profits mainly reinvested in the social aim.',
    caption: 'Liability and profit distribution for the five forms of business.' },
];
