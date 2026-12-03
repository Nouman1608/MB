// Figures for Edexcel A Level Accounting YAC11, Non-current asset depreciation.
// Numbers are the lesson's own (machine bought 1 April, Pell Joinery tools, equipment and van).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-accounting-yac11-non-current-asset-depreciation';
const W = 900;
const wrap = (s, n) => { const L = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > n) { L.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) L.push(c); return L; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const fmt = (n) => n.toLocaleString('en-GB');

// A ledger T account. dr, cr: [[label, amount]]; total: text. Returns { svg, height }.
function tacc(x, y, w, title, dr, cr, total, size = 15) {
  const o = [];
  const half = w / 2, n = Math.max(dr.length, cr.length);
  const h = 96 + n * 30 + 56;
  o.push(panel(x, y, w, h, '#ffffff', C.panelEdge));
  o.push(t(x + w / 2, y + 32, title, { size: 18, weight: 700, anchor: 'middle' }));
  o.push(line(x + 12, y + 48, x + w - 12, y + 48, C.ink, 2.5));
  o.push(line(x + half, y + 48, x + half, y + h - 14, C.ink, 2.5));
  o.push(t(x + 16, y + 70, 'Dr', { size: 13, weight: 700, fill: C.tealDark }));
  o.push(t(x + half + 16, y + 70, 'Cr', { size: 13, weight: 700, fill: C.rust }));
  dr.forEach(([a, b], i) => { o.push(t(x + 16, y + 98 + i * 30, a, { size })); o.push(t(x + half - 14, y + 98 + i * 30, b, { size, anchor: 'end' })); });
  cr.forEach(([a, b], i) => { o.push(t(x + half + 16, y + 98 + i * 30, a, { size })); o.push(t(x + w - 14, y + 98 + i * 30, b, { size, anchor: 'end' })); });
  const yl = y + 98 + n * 30 - 12;
  o.push(line(x + 12, yl, x + w - 12, yl, C.ink, 2));
  o.push(t(x + half - 14, yl + 28, total, { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(x + w - 14, yl + 28, total, { size: 17, weight: 700, anchor: 'end' }));
  return { svg: o.join(''), height: h };
}

// ---------- 1. Part-year policy ----------
function partYear() {
  const o = [];
  o.push(rect(40, 100, 820, 48, C.cream, C.olive, 3, 12));
  o.push(t(450, 131, 'Machine bought 1 April for $18,000: residual value $2,000, life 8 years, year end 31 December', { size: 15.5, weight: 700, anchor: 'middle' }));
  const rows = [
    ['Straight line annual charge: (18,000 − 2,000) ÷ 8', 2000, C.teal, C.tealDark],
    ['Policy A, Year 1, by months of ownership: 2,000 × 9/12', 1500, C.teal, C.tealDark],
    ['Policy B, Year 1, full year in year of purchase', 2000, C.teal, C.tealDark],
    ['Reducing balance 25%, Year 1, by months: 18,000 × 25% × 9/12', 3375, '#f3d9c8', C.rust],
    ['Reducing balance 25%, Year 2: (18,000 − 3,375) × 25% (nearest dollar)', 3656, '#f3d9c8', C.rust],
  ];
  const k = 460 / 3656, x0 = 60;
  rows.forEach(([a, v, fill, edge], i) => {
    const y = 172 + i * 66;
    o.push(t(x0, y + 16, a, { size: 15.5, weight: 700 }));
    o.push(rect(x0, y + 26, v * k, 28, fill, edge, 2.5, 4));
    o.push(t(x0 + v * k + 12, y + 47, '$' + fmt(v), { size: 18, weight: 700, fill: edge }));
  });
  const yn = 172 + 5 * 66 + 6;
  const n = note(40, yn, 820, [
    'The method gives the annual figure; the policy decides how much falls in a part year.',
    'The question states the policy. The wrong policy costs marks on every later figure.',
    ['Reducing balance does not use the residual value in the calculation.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'Reading the depreciation policy', o.join('\n'));
}

// ---------- 2. Revaluation method ----------
function reval() {
  const o = [];
  o.push(rect(40, 100, 820, 86, '#dfe9f6', C.blue, 3, 14));
  o.push(t(450, 130, 'Depreciation = opening valuation + purchases in the year − closing valuation', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 166, 'Pell Joinery loose tools:   3,800 + 1,450 − 3,950 = $1,300', { size: 20, weight: 700, anchor: 'middle' }));
  const ta = tacc(40, 206, 560, 'Loose tools account',
    [['1 Jan Balance b/d', '3,800'], ['Bank', '1,450']],
    [['Profit or loss: depreciation', '1,300'], ['31 Dec Balance c/d', '3,950']], '5,250', 15);
  o.push(ta.svg);
  const x = 620, w = 240;
  o.push(rect(x, 206, w, ta.height, C.cream, C.olive, 3, 14));
  o.push(t(x + w / 2, 240, 'Revaluation method', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(lines(x + 16, 274, wrap('For groups of small, similar items: loose tools, crockery, containers.', 28), { size: 14 }, 20));
  o.push(lines(x + 16, 338, wrap('No provision for depreciation account: the asset account carries the valuation.', 28), { size: 14, weight: 700 }, 20));
  const yn = 206 + ta.height + 22;
  const n = note(40, yn, 820, [
    'Items are valued at the end of each year; depreciation is the fall in value.',
    'The method is simple but subjective, because the valuation is a judgement.',
    ['Depreciation can vary sharply from year to year.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'The revaluation method', o.join('\n'));
}

// ---------- 3. Change of method ----------
function change() {
  const o = [];
  o.push(rect(40, 100, 820, 52, C.cream, C.olive, 3, 12));
  o.push(t(450, 132, 'Pell Joinery: $40,000 equipment, reducing balance 30%, then straight line from Year 3', { size: 15.5, weight: 700, anchor: 'middle' }));
  const base = 410, k = 220 / 12000;
  o.push(line(60, base, 640, base, C.ink, 3));
  const bars = [
    ['Year 1', 12000, '28,000'], ['Year 2', 8400, '19,600'], ['Year 3', 4000, ''],
  ];
  bars.forEach(([lab, v, ca], i) => {
    const bx = 80 + i * 150, h = v * k;
    o.push(rect(bx, base - h, 90, h, i < 2 ? '#f3d9c8' : C.teal, i < 2 ? C.rust : C.tealDark, 2.5, 4));
    o.push(t(bx + 45, base - h - 10, '$' + fmt(v), { size: 18, weight: 700, anchor: 'middle', fill: i < 2 ? C.rust : C.tealDark }));
    o.push(t(bx + 45, base + 24, lab, { size: 16, weight: 700, anchor: 'middle' }));
    if (ca) o.push(t(bx + 45, base + 46, 'carrying amount ' + ca, { size: 12.5, anchor: 'middle', fill: C.muted }));
  });
  // dashed marker: Year 3 if unchanged
  const bx3 = 80 + 2 * 150, h5 = 5880 * k;
  o.push(`<rect x="${bx3}" y="${base - h5}" width="90" height="${h5}" fill="none" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="7 6"/>`);
  o.push(t(bx3 + 100, base - h5 + 6, '$5,880 if unchanged', { size: 14, weight: 700, fill: C.rust }));
  o.push(t(bx3 + 100, base - 46, '$4,000 new method:', { size: 13.5, weight: 700, fill: C.tealDark }));
  o.push(t(bx3 + 100, base - 28, '(19,600 − 3,600) ÷ 4', { size: 13.5, fill: C.tealDark }));
  o.push(rect(670, 190, 190, 150, C.tealLight, C.tealDark, 3, 14));
  o.push(t(765, 226, 'Year 3 profit is', { size: 16, anchor: 'middle', weight: 700 }));
  o.push(t(765, 268, '$1,880', { size: 32, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(765, 300, 'higher than without', { size: 16, anchor: 'middle', weight: 700 }));
  o.push(t(765, 322, 'the change', { size: 16, anchor: 'middle', weight: 700 }));
  const yn = 490;
  const n = note(40, yn, 820, [
    'The new method applies to the carrying amount from the date of the change.',
    'Earlier years are not restated. The charge is $4,000 in each of Years 3 to 6.',
    ['The change breaks consistency, so the reason and the effect on profit are disclosed.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'Effect of a change of depreciation method', o.join('\n'));
}

// ---------- 4. Part exchange disposal ----------
function disposal() {
  const o = [];
  const ta = tacc(40, 100, 570, 'Disposal account: old van',
    [['Vans (cost of old van)', '30,000']],
    [['Provision for depreciation', '18,000'], ['Vans (part-exchange allowance)', '8,000'], ['Loss on disposal', '4,000']], '30,000', 14);
  o.push(ta.svg);
  const x = 630, w = 230;
  o.push(rect(x, 100, w, 130, C.cream, C.olive, 3, 14));
  o.push(t(x + w / 2, 130, 'Loss on disposal', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(x + w / 2, 160, 'Carrying amount', { size: 14.5, anchor: 'middle' }));
  o.push(t(x + w / 2, 182, '30,000 − 18,000 = 12,000', { size: 14.5, anchor: 'middle', weight: 700 }));
  o.push(t(x + w / 2, 206, '12,000 − 8,000 = $4,000', { size: 14.5, anchor: 'middle', weight: 700, fill: C.rust }));
  o.push(rect(x, 246, w, 150, C.tealLight, C.tealDark, 3, 14));
  o.push(t(x + w / 2, 276, 'New van recorded at', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(x + w / 2, 312, '$36,000', { size: 28, weight: 700, anchor: 'middle' }));
  o.push(t(x + w / 2, 342, '= allowance 8,000', { size: 14.5, anchor: 'middle' }));
  o.push(t(x + w / 2, 364, '+ bank 28,000', { size: 14.5, anchor: 'middle' }));
  const yn = Math.max(100 + ta.height, 396) + 24;
  const n = note(40, yn, 820, [
    'The allowance is the old van’s sale proceeds and part payment for the new van.',
    'Recording only the cash paid understates the asset and the later depreciation.',
    ['A large loss suggests under-depreciation; a large profit suggests over-depreciation.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'Disposal of an asset by part exchange', o.join('\n'));
}

export const figures = [
  { name: '01-part-year-policy', after: '## Reading the depreciation policy for part years', svg: partYear(),
    alt: 'Bar chart for a machine bought on 1 April for 18,000 dollars with residual value 2,000 and life 8 years. Straight line annual charge 2,000; Year 1 by months 1,500; Year 1 full-year policy 2,000; reducing balance 25 percent Year 1 by months 3,375 and Year 2 3,656.',
    caption: 'The part-year policy changes the Year 1 charge.' },
  { name: '02-revaluation-method', after: '## The revaluation method', svg: reval(),
    alt: 'Revaluation method formula: depreciation equals opening valuation plus purchases less closing valuation, 3,800 plus 1,450 less 3,950 equals 1,300 dollars. The loose tools account shows balance b/d 3,800 and bank 1,450 on the debit side, and depreciation 1,300 and balance c/d 3,950 on the credit side, each totalling 5,250.',
    caption: 'Revaluation method: depreciation is the fall in valuation.' },
  { name: '03-change-of-method', after: '## A change of method (1.1.18)', svg: change(),
    alt: 'Bar chart of Pell Joinery equipment depreciation: Year 1 12,000 and Year 2 8,400 under reducing balance at 30 percent; Year 3 4,000 under straight line, against 5,880 if the method were unchanged. Year 3 profit is 1,880 dollars higher with the change.',
    caption: 'Changing method lowers the Year 3 charge and raises profit by $1,880.' },
  { name: '04-part-exchange-disposal', after: '## Disposal by part exchange (1.1.19)', svg: disposal(),
    alt: 'Disposal account for the old van: debit cost 30,000; credits provision for depreciation 18,000, part-exchange allowance 8,000 and loss on disposal 4,000, totalling 30,000. The new van is recorded at its full price of 36,000, made up of the allowance 8,000 and 28,000 paid from the bank.',
    caption: 'A part exchange: loss on disposal of $4,000 and a new van recorded at $36,000.' },
];
