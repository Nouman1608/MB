// Figures for AQA AS Economics 7135, 3.1.5 The market mechanism, market failure and government intervention.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
export const slug = 'aqa-as-level-economics-7135-market-mechanism-market-failure-and-government-intervention';
const TEAL = { fill: C.tealDark };
const box = (x, y, w, h, lines, fill, edge = C.panelEdge, size = 16, boldFirst = true) => {
  const lh = size + 5, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size / 3;
  return rect(x, y, w, h, fill, edge, 2.5, 12) + lines.map((s, i) => tx(x + w / 2, y0 + i * lh, s, C.ink, size, 'middle', boldFirst && i === 0 ? 700 : 400)).join('');
};

// ---------- 1. Three functions of prices ----------
function functions() {
  const o = [];
  const cols = [
    ['Signalling', C.tealLight, C.teal, ['Price changes tell buyers and', 'sellers that conditions', 'have changed'], ['Rising prices show producers', 'that consumers want more', 'bicycles']],
    ['Incentive', C.cream, C.mustard, ['Higher prices raise potential', 'profit, encouraging more', 'supply'], ['Firms expand output and', 'new firms enter']],
    ['Rationing', C.tealLight, C.teal, ['Higher prices limit demand to', 'the quantity available'], ['Buyers who value bicycles', 'less drop out']],
  ];
  cols.forEach(([h, fill, edge, what, ex], i) => {
    const x = 30 + i * 285, w = 270;
    o.push(rect(x, 100, w, 320, '#ffffff', edge, 2.5, 14));
    o.push(rect(x, 100, w, 50, fill, edge, 2.5, 14));
    o.push(tx(x + w / 2, 134, h, C.ink, 22, 'middle'));
    o.push(tx(x + 18, 182, 'What it does', C.muted, 14, 'start', 700));
    what.forEach((l, k) => o.push(tx(x + 18, 208 + k * 22, l, C.ink, 16, 'start', 400)));
    o.push(tx(x + 18, 300, 'A sudden rise in demand for', C.muted, 14, 'start', 700));
    o.push(tx(x + 18, 318, 'electric bicycles', C.muted, 14, 'start', 700));
    ex.forEach((l, k) => o.push(tx(x + 18, 346 + k * 22, l, C.tealDark, 16, 'start', 700)));
  });
  return finish('The three functions of prices', 445, o, [
    'Through these functions the price mechanism answers what to produce, how to produce',
    ['and for whom, without central direction.', TEAL],
  ]);
}

// ---------- 2. Tax on single-use plastic cartons ----------
const X = (q) => 110 + q * 0.75, Y = (p) => 440 - p * 17;
const D = (q) => (900 - q) / 50, S = (q) => (q + 100) / 50, ST = (q) => (q + 200) / 50;
const seg = (f, a, b) => [[X(a), Y(f(a))], [X(b), Y(f(b))]];
function taxFig() {
  const o = [];
  o.push(rect(X(0), Y(11), X(350) - X(0), Y(9) - Y(11), '#f3d9c8', C.rust, 2, 0));
  o.push(axes(110, 440, 700, 335, 'Quantity (thousand cartons a week)', 'Price (£)'));
  [[9, '9'], [10, '10'], [11, '11']].forEach(([p, l]) => o.push(tx(102, Y(p) + 5, l, C.muted, 14, 'end', 400)));
  [[350, '350'], [400, '400']].forEach(([q, l]) => o.push(tx(X(q), 462, l, C.muted, 14, 'middle', 400)));
  o.push(dash(X(0), Y(10), X(400), Y(10), C.ink, 1.5));
  o.push(dash(X(400), Y(10), X(400), 440, C.ink, 1.5));
  o.push(dash(X(350), Y(11), X(350), 440, C.ink, 1.5));
  o.push(poly(seg(D, 0, 800), C.blue));
  o.push(poly(seg(S, 0, 800), C.rust));
  o.push(poly(seg(ST, 0, 700), C.tealDark));
  o.push(dot(X(400), Y(10), C.cream, 8));
  o.push(dot(X(350), Y(11), C.mustard, 9));
  o.push(dot(X(350), Y(9), C.cream, 8));
  o.push(tx(X(800) + 6, Y(D(800)) + 5, 'D', C.blue, 20));
  o.push(tx(X(800) + 6, Y(S(800)) + 5, 'S', C.rust, 20));
  o.push(tx(X(700) + 8, Y(ST(700)) - 8, 'S + tax', C.tealDark, 18));
  o.push(tx(X(8), Y(11) + 15, 'Tax revenue 700', C.rust, 15));
  return finish('A £2 tax on single-use plastic cartons', 500, o, [
    'Free market: P = 10, Q = 400. An external cost of 2 a carton justifies a tax of 2.',
    'With the tax: P = 11, Q = 350. Consumers pay 11 (+1); producers keep 11 − 2 = 9 (−1).',
    ['Tax revenue = 2 × 350 = 700 thousand pounds a week; equal slopes share the cost equally.', TEAL],
  ]);
}

// ---------- 3. Maximum rent ----------
const X2 = (q) => 110 + q * 0.32, Y2 = (r) => 440 - r * 0.2;
const D2 = (q) => (5000 - q) / 4, S2 = (q) => (q + 1000) / 2;
const seg2 = (f, a, b) => [[X2(a), Y2(f(a))], [X2(b), Y2(f(b))]];
function rent() {
  const o = [];
  o.push(axes(110, 440, 700, 335, 'Homes let', 'Monthly rent'));
  [[800, '800'], [1000, '1,000']].forEach(([r, l]) => o.push(tx(102, Y2(r) + 5, l, C.muted, 14, 'end', 400)));
  [[600, '600'], [1000, '1,000'], [1800, '1,800']].forEach(([q, l]) => o.push(tx(X2(q), 462, l, C.muted, 14, 'middle', 400)));
  o.push(dash(X2(0), Y2(1000), X2(1000), Y2(1000), C.ink, 1.5));
  o.push(dash(X2(1000), Y2(1000), X2(1000), 440, C.ink, 1.5));
  o.push(dash(X2(600), Y2(800), X2(600), 440, C.ink, 1.5));
  o.push(dash(X2(1800), Y2(800), X2(1800), 440, C.ink, 1.5));
  o.push(poly(seg2(D2, 0, 2200), C.blue));
  o.push(poly(seg2(S2, 0, 1600), C.rust));
  o.push(line(X2(0), Y2(800), X2(2000), Y2(800), C.tealDark, 4));
  o.push(tx(X2(2000) + 6, Y2(800) + 5, 'Maximum rent 800', C.tealDark, 15));
  o.push(dot(X2(1000), Y2(1000), C.mustard, 9));
  o.push(dot(X2(600), Y2(800), C.cream, 8));
  o.push(dot(X2(1800), Y2(800), C.cream, 8));
  o.push(tx(X2(1000) - 12, Y2(1000) + 30, 'E', C.ink, 19, 'end'));
  o.push(tx(X2(2200) + 6, Y2(D2(2200)) + 5, 'D', C.blue, 20));
  o.push(tx(X2(1600) + 6, Y2(S2(1600)) + 5, 'S', C.rust, 20));
  o.push(arrow(X2(600) + 8, Y2(800) + 30, X2(1800) - 8, Y2(800) + 30, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(X2(1800) - 8, Y2(800) + 30, X2(600) + 8, Y2(800) + 30, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(tx((X2(600) + X2(1800)) / 2, Y2(800) + 56, 'Shortage of 1,200 homes', C.rust, 17, 'middle'));
  return finish('A maximum rent below equilibrium', 495, o, [
    'Qd = 5,000 − 4R and Qs = −1,000 + 2R: R = 1,000 and 1,000 homes are let.',
    'A maximum rent of 800 raises Qd to 1,800 and cuts Qs to 600: a shortage of 1,200.',
    ['Unintended consequence: 400 fewer homes are let than before.', TEAL],
  ], 'Invented city rental market');
}

// ---------- 4. Public goods ----------
function publicGoods() {
  const o = [];
  const dn = (x, y1, y2) => o.push(arrow(x, y1, x, y2, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(box(40, 100, 245, 90, ['Non-rival', 'one person’s use does not', 'reduce what is left for others'], C.tealLight, C.teal, 15));
  o.push(box(300, 100, 245, 90, ['Non-excludable', 'people who do not pay cannot', 'be stopped from benefiting'], C.tealLight, C.teal, 15));
  o.push(arrow(160, 192, 260, 238, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(420, 192, 320, 238, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(box(40, 240, 505, 56, ['Free-rider problem: people can benefit without paying'], '#ffffff', C.panelEdge, 16));
  dn(292, 298, 328);
  o.push(box(40, 330, 505, 56, ['A private firm cannot raise enough revenue'], '#ffffff', C.panelEdge, 16));
  dn(292, 388, 418);
  o.push(box(40, 420, 505, 70, ['The good is not provided', 'complete market failure: a missing market'], C.cream, C.mustard, 16));
  o.push(rect(585, 100, 285, 390, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tx(727, 132, 'Quasi-public goods', C.ink, 19, 'middle'));
  o.push(tx(727, 156, 'one characteristic weakens', C.muted, 15, 'middle', 400));
  [['A road', 'non-excludable until a toll', 'is introduced; rival when', 'congested'], ['Television broadcasting', 'excludable once encrypted', 'signals and subscriptions', 'were possible']].forEach(([h, ...ls], i) => {
    const y = 195 + i * 140;
    o.push(tx(605, y, h, C.tealDark, 17));
    ls.forEach((l, k) => o.push(tx(605, y + 26 + k * 22, l, C.ink, 15, 'start', 400)));
  });
  return finish('Why a pure public good is not provided', 520, o, [
    'A flood barrier protecting a town is a standard example of a pure public good.',
    'Define it as non-rival and non-excludable, not as “provided by the government”.',
    ['Technological change can make a good excludable, so it can be sold privately.', TEAL],
  ]);
}

export const figures = [
  { name: '01-three-functions-of-prices', after: '## 3.1.5.1 The three functions of prices', svg: functions(),
    alt: 'Three cards for the functions of prices, each with a sudden rise in demand for electric bicycles as the example. Signalling: price changes tell buyers and sellers conditions have changed, so rising prices show producers consumers want more bicycles. Incentive: higher prices raise potential profit, so firms expand output and new firms enter. Rationing: higher prices limit demand to the quantity available, so buyers who value bicycles less drop out.',
    caption: 'Prices signal, give incentives and ration: shown for a rise in demand for electric bicycles.' },
  { name: '02-tax-on-external-cost', after: '### Worked example: correcting an external cost with a tax', svg: taxFig(),
    alt: 'Supply and demand diagram for single-use plastic cartons. In the free market demand D and supply S meet at a price of 10 and quantity of 400 thousand a week. A tax of 2 shifts supply up to S plus tax, so the price rises to 11 and quantity falls to 350. Producers keep 9. The shaded rectangle is tax revenue of 2 times 350, which is 700 thousand pounds a week.',
    caption: 'A tax of 2 raises the price to 11, cuts quantity to 350 and raises 700 thousand pounds a week.' },
  { name: '03-maximum-rent', after: '## 3.1.5.8 Tools of intervention', svg: rent(),
    alt: 'Supply and demand diagram for a city rental market with monthly rent on the vertical axis and homes let on the horizontal axis. Equilibrium is a rent of 1,000 with 1,000 homes let. A maximum rent of 800, set below equilibrium, cuts quantity supplied to 600 and raises quantity demanded to 1,800, a shortage of 1,200 homes.',
    caption: 'A maximum rent of 800 creates a shortage of 1,200 homes.' },
  { name: '04-public-goods', after: '## 3.1.5.3 Public goods', svg: publicGoods(),
    alt: 'Flow chart showing that a pure public good is non-rival and non-excludable, which creates the free-rider problem because people can benefit without paying, so a private firm cannot raise enough revenue and the good is not provided, a complete market failure. A side panel explains quasi-public goods, where one characteristic weakens, such as a road with a toll or encrypted television broadcasting.',
    caption: 'Non-rival and non-excludable goods suffer the free-rider problem.' },
];
