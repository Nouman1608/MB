// Figures for OCR A Level Economics H460, Introduction to microeconomics. All numbers are the lesson's own (invented examples).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const lines = (x, y, arr, col = C.ink, size = 15, anchor = 'start', weight = 400, lh = 20) => arr.map((s, i) => tx(x, y + i * lh, s, col, size, anchor, weight)).join('');
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};

export const slug = 'ocr-a-level-economics-h460-introduction-to-microeconomics';
const TEAL = { fill: C.tealDark };

// ---------- 1. Town council: scarcity forces a choice ----------
function council() {
  const o = [];
  const x0 = 150, k = 70;
  const col = { lib: ['#dfe9f6', C.blue, 'Library 4.0'], bar: ['#f3d9c8', C.rust, 'Barrier 3.5'], spo: [C.cream, C.olive, 'Sports hall 2.0'] };
  const val = { lib: 4.0, bar: 3.5, spo: 2.0 };
  const rows = [
    [['lib', 'spo'], 'Library + sports hall: 6.0, affordable', true],
    [['bar', 'spo'], 'Barrier + sports hall: 5.5, affordable', true],
    [['lib', 'bar'], 'Library + barrier: 7.5, cannot afford', false],
    [['lib', 'bar', 'spo'], 'All three: 9.5, cannot afford', false],
  ];
  rows.forEach(([parts, label, ok], i) => {
    const y = 150 + i * 80;
    o.push(tx(x0, y - 10, label, ok ? C.tealDark : C.rust, 16));
    let x = x0;
    parts.forEach((p) => {
      const w = val[p] * k;
      o.push(rect(x, y, w, 40, col[p][0], col[p][1], 3, 4));
      o.push(tx(x + 10, y + 26, col[p][2], C.ink, 15));
      x += w;
    });
    if (i === 0) o.push(tx(x0 + 6 * k + 14, y + 26, 'the barrier is forgone', C.tealDark, 15));
    if (i === 1) o.push(tx(x0 + 6 * k + 14, y + 26, '0.5 unused', C.tealDark, 15));
    if (i === 1) { o.push(`<rect x="${x}" y="${y}" width="${0.5 * k}" height="40" rx="4" fill="none" stroke="${C.tealDark}" stroke-width="2.5" stroke-dasharray="5 4"/>`); }
  });
  o.push(dash(x0 + 6 * k, 118, x0 + 6 * k, 450, C.ink, 3));
  o.push(tx(x0 + 6 * k, 106, 'Capital budget: 6.0 million cu', C.ink, 17, 'middle'));
  o.push(tx(x0, 108, 'Million cu', C.muted, 14, 'start', 400));
  return finish('A town council cannot afford everything', 480, o, [
    'Budget 6.0 million cu; library 4.0, flood barrier 3.5, sports hall 2.0.',
    'Library plus sports hall use the whole budget: the barrier is forgone.',
    ['Evaluate the basis of choice: benefit per cu, who benefits, risk reduced.', TEAL],
  ]);
}

// ---------- 2. Bottle deposit ----------
function deposit() {
  const o = [];
  const panels = [
    ['Return rate', ['of plastic bottles'], 55, 80, '55%', '80%', '+25 percentage points'],
    ['Bottles returned', ['of 10 million a year'], 5.5, 8.0, '5.5 million', '8.0 million', 'an extra 2.5 million'],
    ['Unreturned deposits', ['million cu'], 0.9, 0.4, '0.9', '0.4', 'unclaimed deposits fall'],
  ];
  panels.forEach(([title, sub, b, a, bl, al, delta], i) => {
    const px = 30 + i * 285, base = 400, hmax = 180;
    const mx = Math.max(b, a);
    o.push(rect(px, 120, 265, 350, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(tx(px + 132, 148, title, C.ink, 19, 'middle'));
    o.push(tx(px + 132, 172, sub[0], C.muted, 14, 'middle', 400));
    const hb = (b / mx) * hmax, ha = (a / mx) * hmax;
    o.push(rect(px + 35, base - hb, 85, hb, C.sand, C.olive, 3, 4));
    o.push(tx(px + 77, base - hb - 8, bl, C.olive, 16, 'middle'));
    o.push(rect(px + 145, base - ha, 85, ha, C.teal, C.tealDark, 3, 4));
    o.push(tx(px + 187, base - ha - 8, al, C.tealDark, 16, 'middle'));
    o.push(line(px + 20, base, px + 245, base, C.ink, 3));
    o.push(tx(px + 77, base + 22, 'Before', C.ink, 15, 'middle'));
    o.push(tx(px + 187, base + 22, 'After', C.ink, 15, 'middle'));
    o.push(tx(px + 132, base + 50, delta, C.ink, 15, 'middle'));
  });
  return finish('Did the incentive work?', 494, o, [
    'Return rate: 80 − 55 = 25 percentage points.',
    'Unreturned: 4.5 million × 0.20 = 0.9 million cu; 2.0 million × 0.20 = 0.4.',
    ['Effective: the reward was clear, immediate and large for the effort.', TEAL],
  ], 'A city adds a 0.20 cu refundable deposit to each plastic bottle');
}

// ---------- 3. PPC and efficiency ----------
function ppc() {
  const o = [];
  const x0 = 100, y0 = 420, rx = 640, ry = 290;
  const pt = (deg) => [x0 + rx * Math.cos((deg * Math.PI) / 180), y0 - ry * Math.sin((deg * Math.PI) / 180)];
  const curve = [];
  for (let d = 0; d <= 90; d += 3) curve.push(pt(d));
  o.push(axes(x0, y0, 700, 330, 'Good A', 'Good B'));
  o.push(poly(curve, C.tealDark, 5));
  o.push(tx(260, 124, 'PPC', C.tealDark, 20));
  const P = pt(18), Q = pt(52), I = [250, 350];
  o.push(dot(...P, C.mustard, 10), dot(...Q, C.mustard, 10), dot(...I, C.mustard, 10));
  o.push(tx(P[0] + 16, P[1] - 14, 'X', C.ink, 19));
  o.push(tx(Q[0] + 16, Q[1] - 10, 'Y', C.ink, 19));
  o.push(tx(I[0] - 6, I[1] + 28, 'Z', C.ink, 19, 'middle'));
  o.push(lines(470, 358, ['X: on the PPC, so productively', 'efficient, but allocatively', 'inefficient if A is valued little'], C.ink, 15, 'start', 700, 19));
  o.push(lines(Q[0] + 40, Q[1] - 60, ['Y: on the PPC, with a mix', 'that matches what society wants'], C.ink, 15, 'start', 700, 19));
  o.push(lines(I[0] + 22, I[1] + 2, ['Z: inside the PPC, not', 'productively efficient'], C.ink, 15, 'start', 700, 19));
  return finish('Productive and allocative efficiency', 490, o, [
    'Productive efficiency = lowest cost, on the PPC. Allocative = the right mix.',
    'A point on the PPC can have too much of a good that people value little.',
    ['Judge each system on both kinds of efficiency and on equity.', TEAL],
  ]);
}

// ---------- 4. Opportunity cost of the car park ----------
function carpark() {
  const o = [];
  const base = 400, hmax = 220;
  o.push(line(80, base, 470, base, C.ink, 3));
  o.push(rect(110, base - 3, 110, 3, C.sand, C.olive, 3, 0));
  o.push(tx(165, base - 14, '0', C.olive, 22, 'middle'));
  o.push(tx(165, base + 26, 'Accounting', C.ink, 16, 'middle'));
  o.push(tx(165, base + 46, 'records', C.ink, 16, 'middle'));
  o.push(rect(300, base - hmax, 110, hmax, C.teal, C.tealDark, 3, 4));
  o.push(tx(355, base - hmax - 10, '50,000 cu a year', C.tealDark, 18, 'middle'));
  o.push(tx(355, base + 26, 'Opportunity cost', C.ink, 16, 'middle'));
  o.push(tx(355, base + 46, '(rent forgone)', C.ink, 16, 'middle'));
  o.push(rect(530, 140, 320, 90, C.cream, C.olive, 3.5, 14));
  o.push(lines(690, 170, ['If staff value the parking at', 'less than 50,000 cu a year'], C.ink, 16, 'middle', 700, 22));
  o.push(arrow(690, 232, 690, 288, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(rect(530, 292, 320, 90, C.tealLight, C.tealDark, 3.5, 14));
  o.push(lines(690, 322, ['The firm gains by renting the', 'land and paying a travel allowance'], C.ink, 16, 'middle', 700, 22));
  return finish('The hidden cost of a firm’s own car park', 470, o, [
    'The firm owns the plot, so its accounts show no cost for the car park.',
    'Its opportunity cost is the rent forgone: 50,000 cu a year.',
    ['Opportunity cost reveals hidden costs that accounts miss.', TEAL],
  ]);
}

export const figures = [
  { name: '01-council-capital-choices', after: '## 1. Evaluating scarcity and the requirement to make choices', svg: council(),
    alt: 'Four bars comparing capital spending combinations for a town council with a 6.0 million cu budget. Library plus sports hall costs 6.0 and fits. Flood barrier plus sports hall costs 5.5 and fits with 0.5 unused. Library plus flood barrier costs 7.5 and does not fit. All three cost 9.5 and do not fit.',
    caption: 'Scarcity forces a choice: the library and sports hall mean the flood barrier is forgone.' },
  { name: '02-bottle-deposit-incentive', after: '## 4. Evaluating the effectiveness of incentives', svg: deposit(),
    alt: 'Three before and after bar pairs for a 0.20 cu bottle deposit. The return rate rises from 55 to 80 percent. Bottles returned out of 10 million a year rise from 5.5 million to 8.0 million. Unreturned deposits fall from 0.9 million cu to 0.4 million cu.',
    caption: 'A clear, immediate, large incentive raised the return rate by 25 percentage points.' },
  { name: '03-ppc-efficiency', after: '## 5. Efficiency and evaluating allocation in different systems', svg: ppc(),
    alt: 'A production possibility curve for Good A and Good B with three points. Point X is on the curve with much of Good A, so productively efficient but allocatively inefficient if A is valued little. Point Y is on the curve with a mix that matches what society wants. Point Z is inside the curve and is not productively efficient.',
    caption: 'On the PPC is productively efficient; only the right mix is also allocatively efficient.' },
  { name: '04-opportunity-cost-car-park', after: '## 6. Opportunity cost and its usefulness', svg: carpark(),
    alt: 'Two bars for a firm\'s staff car park. The accounting records show a cost of 0. The opportunity cost, the rent forgone from a developer, is 50,000 cu a year. If staff value the parking at less than that, the firm gains by renting the land and paying a travel allowance.',
    caption: 'Opportunity cost reveals a cost the accounts do not record.' },
];
