// Figures for AQA A Level Economics 7136, The market mechanism, market failure and government intervention.
// Uses only the lesson's invented examples: avocados, the cement market (P = 100 - Q etc.), the rental market and the cement tax.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const tri = (pts, fill, edge = 'none', sw = 2) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${edge}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
const TEAL = { fill: C.tealDark };
function wrap(s, n) {
  const out = [];
  let cur = '';
  s.split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
  out.push(cur);
  return out;
}

export const slug = 'aqa-a-level-economics-7136-market-mechanism-market-failure-and-government-intervention';

// ---------- 1. Three functions of prices ----------
function functions() {
  const o = [];
  o.push(rect(300, 115, 300, 54, C.cream, C.ink, 2.5, 12));
  o.push(tx(450, 148, 'A drought cuts avocado supply', C.ink, 17, 'middle'));
  o.push(arrow(450, 171, 450, 208, { color: C.ink }));
  o.push(rect(350, 212, 200, 50, '#f3d9c8', C.rust, 2.5, 12));
  o.push(tx(450, 244, 'The price rises', C.rust, 18, 'middle'));
  const cards = [
    [50, 'Rationing', 'A higher price reduces quantity demanded, so a scarce good goes to those most willing and able to pay.', 'Shoppers buy fewer.', C.blue],
    [320, 'Signalling', 'A rising price tells producers that consumers want more, and tells consumers the good is becoming scarcer.', 'The price rise is the signal.', C.olive],
    [590, 'Incentive', 'A higher price raises expected profit, encouraging firms to move resources into producing more.', 'Growers in other regions plant more.', C.tealDark],
  ];
  cards.forEach(([x, h, body, ex, col]) => {
    o.push(arrow(450, 264, x + 130, 318, { color: col, w: 3 }));
    o.push(panel(x, 322, 260, 215, '#ffffff', col));
    o.push(tx(x + 130, 354, h, col, 20, 'middle'));
    wrap(body, 31).forEach((l, i) => o.push(tx(x + 16, 386 + i * 22, l, C.ink, 14.5, 'start', 400)));
    wrap(ex, 28).forEach((l, i) => o.push(tx(x + 16, 490 + i * 21, l, col, 15, 'start', 700)));
  });
  return finish('The price mechanism: an avocado drought', 560, o, [
    'Prices ration, signal and give incentives, which coordinates buyers and sellers.',
    'The mechanism is impersonal: it allocates by willingness and ability to pay, not by need.',
  ]);
}

// ---------- 2. Cement externality ----------
function cement() {
  const o = [];
  const X = (q) => 110 + q * 6, Y = (p) => 450 - p * 3.3;
  o.push(tri([[X(30), Y(70)], [X(40), Y(60)], [X(40), Y(80)]], '#f3d9c8', C.rust, 2.5));
  o.push(axes(110, 450, 650, 330, 'Quantity of cement', 'Price'));
  [30, 40].forEach((q) => o.push(tx(X(q), 472, String(q), C.muted, 14, 'middle', 400)));
  [60, 70].forEach((p) => o.push(tx(100, Y(p) + 5, String(p), C.muted, 14, 'end', 400)));
  o.push(dash(X(0), Y(60), X(40), Y(60), C.ink, 1.5));
  o.push(dash(X(0), Y(70), X(30), Y(70), C.ink, 1.5));
  o.push(dash(X(30), Y(70), X(30), 450, C.ink, 1.5));
  o.push(dash(X(40), Y(60), X(40), 450, C.ink, 1.5));
  o.push(poly([[X(0), Y(100)], [X(80), Y(20)]], C.blue));
  o.push(poly([[X(0), Y(20)], [X(80), Y(100)]], C.rust));
  o.push(poly([[X(0), Y(40)], [X(60), Y(100)]], C.tealDark));
  o.push(tx(X(80) + 8, Y(20) + 5, 'MPB = MSB (demand)', C.blue, 15));
  o.push(tx(X(80) + 8, Y(100) + 5, 'MPC (supply)', C.rust, 15));
  o.push(tx(X(60) + 8, Y(100) - 6, 'MSC', C.tealDark, 16));
  o.push(dot(X(40), Y(60), C.mustard, 8));
  o.push(dot(X(30), Y(70), C.mustard, 8));
  o.push(tx(X(40) + 12, Y(30), 'Market:', C.ink, 15));
  o.push(tx(X(40) + 12, Y(30) + 20, 'Q = 40, P = 60', C.ink, 15));
  o.push(tx(X(4), Y(10), 'Optimum:', C.ink, 15));
  o.push(tx(X(4), Y(10) + 20, 'Q = 30, P = 70', C.ink, 15));
  o.push(tx(X(26), Y(93), 'Welfare loss', C.rust, 15, 'middle'));
  o.push(arrow(X(32), Y(90) + 4, X(36), Y(74), { color: C.rust, marker: 'ahR', w: 2.5 }));
  return finish('Cement: a negative production externality', 520, o, [
    'MPC: P = 20 + Q; external cost 20 per unit, so MSC: P = 40 + Q; MPB: P = 100 − Q.',
    'The market over-produces by 10 units. Welfare loss = ½ × 10 × 20 = 100.',
    ['A tax of 20 a unit moves the market to Q = 30 and raises 20 × 30 = 600.', TEAL],
  ]);
}

// ---------- 3. Maximum rent ----------
function rent() {
  const o = [];
  const X = (q) => 110 + q * 1.3, Y = (p) => 450 - p * 6.4;
  o.push(axes(110, 450, 680, 330, 'Homes to rent', 'Rent'));
  [200, 300, 350].forEach((q) => o.push(tx(X(q), 472, String(q), C.muted, 14, 'middle', 400)));
  [15, 20].forEach((p) => o.push(tx(100, Y(p) + 5, String(p), C.muted, 14, 'end', 400)));
  o.push(poly([[X(0), Y(50)], [X(480), Y(2)]], C.blue));
  o.push(poly([[X(0), Y(5)], [X(500), Y(30)]], C.rust));
  o.push(tx(X(470), Y(8), 'Demand', C.blue, 16, 'middle'));
  o.push(tx(X(500) + 8, Y(30) + 5, 'Supply', C.rust, 16));
  o.push(dash(X(0), Y(20), X(300), Y(20), C.ink, 1.5));
  o.push(dash(X(300), Y(20), X(300), 450, C.ink, 1.5));
  o.push(dot(X(300), Y(20), C.mustard, 9));
  o.push(tx(X(325), Y(37), 'Equilibrium: P = 20, Q = 300', C.ink, 15));
  o.push(line(X(335), Y(37) + 8, X(300) + 6, Y(20) - 9, C.ink, 1.5));
  o.push(poly([[X(0), Y(15)], [X(450), Y(15)]], C.tealDark, 3.5, '10 6'));
  o.push(tx(X(0) + 10, Y(15) + 24, 'Maximum rent 15', C.tealDark, 15));
  o.push(dash(X(200), Y(15), X(200), 450, C.ink, 1.5));
  o.push(dash(X(350), Y(15), X(350), 450, C.ink, 1.5));
  o.push(dot(X(200), Y(15), C.mustard, 7));
  o.push(dot(X(350), Y(15), C.mustard, 7));
  o.push(`<line x1="${X(200) + 10}" y1="${Y(15) + 40}" x2="${X(350) - 10}" y2="${Y(15) + 40}" stroke="${C.rust}" stroke-width="3" marker-end="url(#ahR)" marker-start="url(#ahR)"/>`);
  o.push(tx(X(300) - 10, Y(15) + 70, 'Shortage 150', C.rust, 16, 'end'));
  return finish('A maximum rent below equilibrium', 515, o, [
    'Qd = 500 − 10P and Qs = 20P − 100 give P = 20 and Q = 300.',
    'At a maximum rent of 15, Qd = 350 and Qs = 200: a shortage of 150 homes.',
    ['Non-price rationing, waiting lists or side payments may appear, and fewer homes are let than before.', TEAL],
  ]);
}

// ---------- 4. Government failure ----------
function failure() {
  const o = [];
  o.push(rect(250, 112, 400, 56, C.cream, C.ink, 2.5, 12));
  o.push(tx(450, 148, 'Intervention: the cement tax', C.ink, 19, 'middle'));
  const rows = [
    ['Information', 'If the true external cost is 12 rather than 20, a tax of 20 cuts output below the optimum.', C.blue, 'ah'],
    ['Conflicting objectives', 'The government may also want cheap housebuilding, which the tax raises in cost.', C.olive, 'ahO'],
    ['Administrative costs', 'Measuring emissions and collecting the tax uses resources.', C.tealDark, 'ahT'],
    ['Unintended consequences', 'Production may move to a country with weaker rules, so pollution is shifted, not reduced.', C.rust, 'ahR'],
  ];
  rows.forEach(([h, body, col, mk], i) => {
    const y = 205 + i * 92;
    o.push(rect(50, y, 240, 78, col, col, 2.5, 12));
    o.push(tx(170, y + 46, h, '#ffffff', 17, 'middle'));
    o.push(arrow(292, y + 39, 328, y + 39, { color: col, marker: mk, w: 3 }));
    o.push(panel(330, y, 520, 78, '#ffffff', col));
    wrap(body, 62).forEach((l, j, arr) => o.push(tx(348, y + 39 - (arr.length - 1) * 11 + j * 22 + 5, l, C.ink, 14.5, 'start', 400)));
  });
  return finish('Testing the cement tax for government failure', 580, o, [
    'Even when there is market failure, intervention will not necessarily improve welfare.',
    'A strong conclusion compares the welfare loss from the failure with the likely cost of the mistakes.',
  ]);
}

export const figures = [
  { name: '01-prices', after: '## Step 1: how markets should allocate resources', svg: functions(),
    alt: 'Flow diagram. A drought cuts avocado supply, so the price rises. Three boxes show the functions of prices: rationing, where shoppers buy fewer; signalling, where the price rise tells producers and consumers about scarcity; and incentive, where growers in other regions plant more because it is profitable.',
    caption: 'The three functions of prices, shown with the avocado drought example.' },
  { name: '02-cement', after: '## Step 3: measure it', svg: cement(),
    alt: 'Diagram of a negative production externality in the invented cement market. Demand is P = 100 minus Q, marginal private cost is P = 20 plus Q and marginal social cost is P = 40 plus Q. The market produces Q = 40 at P = 60 but the social optimum is Q = 30 at P = 70. The small triangle between them is the welfare loss of 100.',
    caption: 'The market over-produces cement by 10 units, a welfare loss of 100.' },
  { name: '03-max-rent', after: '## Step 4: choose the intervention', svg: rent(),
    alt: 'Supply and demand diagram for the invented rental market. Equilibrium is a rent of 20 and 300 homes. A maximum rent of 15 below equilibrium leaves quantity demanded at 350 and quantity supplied at 200, a shortage of 150 homes.',
    caption: 'A maximum price below equilibrium creates a shortage of 150 homes.' },
  { name: '04-failure', after: '## Step 5: test for government failure', svg: failure(),
    alt: 'Four boxes applying the sources of government failure to the cement tax: inadequate information about the true external cost, conflicting objectives such as cheap housebuilding, administrative costs of measuring emissions and collecting the tax, and unintended consequences such as production moving to a country with weaker rules.',
    caption: 'Each source of government failure applied to the cement tax.' },
];
