// Figures for AQA A Level Economics 7136, How the macroeconomy works.
// Uses only the lesson's invented Country C numbers (injections 400, withdrawals table, MPC 0.8) and its AS/AD descriptions.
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
const TEAL = { fill: C.tealDark };

export const slug = 'aqa-a-level-economics-7136-how-the-macroeconomy-works';

// ---------- 1. Injections and withdrawals ----------
function flow() {
  const o = [];
  const X = (n) => 110 + (n - 800) * 0.68, Y = (b) => 450 - (b - 200) * 0.95;
  o.push(axes(110, 450, 690, 320, 'National income (billion)', 'Billion'));
  [1000, 1200, 1400, 1600, 1800].forEach((n) => o.push(tx(X(n), 472, n.toLocaleString('en-GB'), C.muted, 14, 'middle', 400)));
  [250, 300, 350, 400, 450].forEach((b) => o.push(tx(100, Y(b) + 5, String(b), C.muted, 14, 'end', 400)));
  o.push(poly([[X(1000), Y(400)], [X(1800), Y(400)]], C.blue, 4.5));
  o.push(poly([[X(1000), Y(450)], [X(1800), Y(450)]], C.blue, 3, '8 6'));
  o.push(poly([[X(1000), Y(250)], [X(1200), Y(300)], [X(1400), Y(350)], [X(1600), Y(400)], [X(1800), Y(450)]], C.rust, 4.5));
  o.push(dash(X(1600), Y(400), X(1600), 450, C.ink, 2));
  o.push(dash(X(1800), Y(450), X(1800), 450, C.ink, 2));
  o.push(dot(X(1600), Y(400), C.mustard, 10));
  o.push(dot(X(1800), Y(450), C.mustard, 10));
  o.push(tx(X(1600) + 68, Y(400) + 40, 'Equilibrium', C.ink, 15, 'middle'));
  o.push(tx(X(1600) + 68, Y(400) + 60, '1,600', C.ink, 15, 'middle'));
  o.push(tx(X(1000) + 8, Y(400) - 12, 'Injections (I + G + X) = 400', C.blue, 16));
  o.push(tx(X(1000) + 8, Y(450) - 12, 'Injections rise to 450', C.blue, 15));
  o.push(tx(X(1000) + 8, Y(250) + 28, 'Withdrawals (S + T + M)', C.rust, 16));
  o.push(tx(X(1800) + 14, Y(450) - 18, 'New equilibrium: 1,800', C.ink, 15, 'end'));
  o.push(tx(X(1200), 140, 'Below 1,600: injections', C.tealDark, 15, 'middle'));
  o.push(tx(X(1200), 160, 'exceed withdrawals, income rises', C.tealDark, 15, 'middle'));
  return finish('Country C: injections and withdrawals', 520, o, [
    'Equilibrium: planned injections equal planned withdrawals, at income of 1,600.',
    'A 50 rise in injections moves equilibrium to 1,800: income rises by 200, the multiplier at work.',
    ['Equilibrium income need not be full employment income.', TEAL],
  ]);
}

// ---------- 2. Multiplier rounds ----------
function rounds() {
  const o = [];
  const base = 440, sc = 3;
  o.push(line(60, base, 840, base, C.ink, 2.5));
  const bars = [[20, 'Injection', '20', C.blue], [16, 'Spent', '16', C.rust], [12.8, 'Spent', '12.8', C.rust], [10.24, 'Spent', '10.24', C.rust]];
  bars.forEach(([v, a, l, col], i) => {
    const x = 80 + i * 110;
    o.push(rect(x, base - v * sc, 80, v * sc, col, C.ink, 2.5, 0));
    o.push(tx(x + 40, base - v * sc - 10, l, C.ink, 19, 'middle'));
    o.push(tx(x + 40, base + 26, a, C.ink, 15, 'middle', 400));
  });
  o.push(tx(545, 420, '...', C.ink, 28, 'middle'));
  o.push(arrow(580, 330, 650, 330, { color: C.ink, w: 3 }));
  o.push(tx(615, 312, 'Sum of', C.muted, 14, 'middle', 400));
  o.push(tx(615, 350, 'rounds', C.muted, 14, 'middle', 400));
  o.push(rect(680, base - 100 * 3, 130, 100 * 3, C.tealDark, C.ink, 2.5, 0));
  o.push(tx(745, base - 100 * 3 - 10, '100', C.ink, 22, 'middle'));
  o.push(tx(745, base + 26, 'Total change in income', C.ink, 14, 'middle', 400));
  o.push(tx(130, 150, 'Extra government spending 20 billion, MPC = 0.8', C.ink, 18, 'start'));
  o.push(tx(130, 176, 'k = 1 ÷ (1 − 0.8) = 5, so 20 × 5 = 100 billion', C.tealDark, 17, 'start'));
  return finish('Country C: the multiplier round by round', 505, o, [
    'Each round, 0.8 of the income received is spent: 16, then 12.8, then 10.24 and so on.',
    'The successive rounds add up to 100 billion. All values in billion.',
    ['With an MPC of 0.6, k = 2.5 and the same 20 billion adds only 50 billion.', TEAL],
  ]);
}

// ---------- 3. Keynesian AS curve ----------
function keynes() {
  const o = [];
  o.push(axes(110, 400, 560, 270, 'Real national output', 'Price level'));
  o.push(path('M150,360 L330,360', { stroke: C.tealDark, w: 5 }));
  o.push(path('M330,360 Q 500,355 545,215', { stroke: C.olive, w: 5 }));
  o.push(path('M545,215 L549,150', { stroke: C.rust, w: 5 }));
  o.push(tx(560, 160, 'AS', C.ink, 20));
  const card = (x, col, head, lines) => {
    o.push(panel(x, 470, 265, 115, '#ffffff', col));
    o.push(tx(x + 14, 498, head, col, 16));
    lines.forEach((s, i) => o.push(tx(x + 14, 525 + i * 21, s, C.ink, 14, 'start', 400)));
  };
  card(40, C.tealDark, 'Horizontal: deep recession', ['Rise in AD: real output and', 'employment rise; little or no', 'rise in the price level']);
  card(318, C.olive, 'Rising: approaching capacity', ['Rise in AD: both output and', 'prices rise']);
  card(596, C.rust, 'Vertical: full capacity', ['Rise in AD: only the price', 'level rises']);
  o.push(tx(230, 345, 'Large spare capacity', C.tealDark, 15, 'middle'));
  o.push(tx(390, 300, 'Bottlenecks appear', C.olive, 15, 'middle'));
  o.push(tx(535, 190, 'Full capacity', C.rust, 15, 'end'));
  return finish('The Keynesian aggregate supply curve', 605, o, [
    'The Keynesian AS curve has three ranges; the same rise in AD has different effects in each.',
    'The vertical LRAS instead marks normal capacity output: more AD only raises prices in the long run.',
    ['If an extract describes high unemployment and idle factories, the horizontal range fits.', TEAL],
  ]);
}

// ---------- 4. Shocks ----------
function mini(o, ox, oy, title, kind) {
  o.push(panel(ox, oy, 400, 290, '#ffffff', C.panelEdge));
  o.push(tx(ox + 200, oy + 28, title, C.ink, 16, 'middle'));
  const x0 = ox + 60, y0 = oy + 245;
  o.push(line(x0, y0, x0 + 310, y0, C.ink, 2.5));
  o.push(line(x0, y0, x0, y0 - 190, C.ink, 2.5));
  o.push(tx(x0 + 310, y0 + 22, 'Real national output', C.muted, 12.5, 'end', 700));
  o.push(tx(x0 - 6, y0 - 198, 'Price level', C.muted, 12.5, 'start', 700));
  // linear curves y = a + b*x (screen); AD slopes down, SRAS slopes up
  const ad = (sh) => ({ a: y0 - 175, b: 0.45, sh });
  const sr = (sh) => ({ a: y0 - 10, b: -0.6, sh });
  const yAt = (c, x) => c.a + c.b * (x - x0 - c.sh);
  const meet = (c1, c2) => { const x = (c2.a - c1.a + c1.b * (x0 + c1.sh) - c2.b * (x0 + c2.sh)) / (c1.b - c2.b); return [x, yAt(c1, x)]; };
  const draw = (c, col, lab, w = 3.5, dy = 5) => {
    const xa = x0 + 25; let xb = x0 + 285; if (yAt(c, xb) < y0 - 185) xb = x0 + c.sh + (y0 - 185 - c.a) / c.b;
    o.push(path(`M${xa},${yAt(c, xa).toFixed(1)} L${xb},${yAt(c, xb).toFixed(1)}`, { stroke: col, w }));
    o.push(tx(xb + 4, yAt(c, xb) + dy, lab, col, 14));
  };
  let c1, c2, k1, k2, base, moved;
  if (kind === 'ad') { base = [ad(0), sr(0)]; moved = ad(-55); draw(base[0], C.blue, 'AD1'); draw(moved, C.tealDark, 'AD2'); draw(base[1], C.rust, 'SRAS'); k1 = meet(base[0], base[1]); k2 = meet(moved, base[1]); }
  else { base = [ad(0), sr(0)]; moved = sr(-55); draw(base[0], C.blue, 'AD'); draw(base[1], C.rust, 'SRAS1', 3.5, 22); draw(moved, C.tealDark, 'SRAS2', 3.5, -8); k1 = meet(base[0], base[1]); k2 = meet(base[0], moved); }
  [k1, k2].forEach(([x, y], i) => {
    o.push(dash(x0, y, x, y, C.ink, 1.5));
    o.push(dash(x, y, x, y0, C.ink, 1.5));
    o.push(dot(x, y, C.mustard, 7));
    o.push(tx(x0 - 8, y + 5, 'P' + (i + 1), C.ink, 13, 'end'));
    o.push(tx(x, y0 + 17, 'Y' + (i + 1), C.ink, 13, 'middle'));
  });
  return { k1, k2 };
}
function shocks() {
  const o = [];
  mini(o, 40, 110, 'Demand-side shock: AD shifts left', 'ad');
  mini(o, 460, 110, 'Supply-side shock: SRAS shifts left', 'sras');
  o.push(tx(240, 430, 'Exports fall 15 billion; with k = 4,', C.ink, 14.5, 'middle', 400));
  o.push(tx(240, 450, 'income falls by up to 60 billion', C.ink, 14.5, 'middle', 400));
  o.push(tx(660, 430, 'World oil prices double: costs rise,', C.ink, 14.5, 'middle', 400));
  o.push(tx(660, 450, 'price level up and real output down', C.ink, 14.5, 'middle', 400));
  return finish('Country C: two shocks that start abroad', 475, o, [
    'Demand-side shock: output falls, cyclical unemployment rises, inflationary pressure eases.',
    'Supply-side shock: price level rises and output falls, a combination called stagflation.',
    ['Dilemma for demand-side policy: raising AD worsens inflation, cutting it worsens unemployment.', TEAL],
  ]);
}

export const figures = [
  { name: '01-injections-and-withdrawals', after: '## The circular flow as a balance', svg: flow(),
    alt: 'Line chart for Country C with national income in billion on the horizontal axis. Injections are a flat line at 400. Withdrawals rise from 250 at income of 1,000 to 450 at income of 1,800, crossing injections at 400 at income of 1,600, the equilibrium. A dashed line shows injections rising to 450, with a new equilibrium at income of 1,800.',
    caption: 'Equilibrium income is where injections equal withdrawals.' },
  { name: '02-multiplier-rounds', after: '## The multiplier from the marginal propensity to consume', svg: rounds(),
    alt: 'Bar chart of the multiplier rounds for Country C with an MPC of 0.8. An injection of 20 billion is followed by spending of 16, 12.8 and 10.24 billion in successive rounds, and so on. The rounds sum to a total change in national income of 100 billion, since k is 5.',
    caption: 'Each round of spending is 0.8 of the last, so 20 billion becomes 100 billion.' },
  { name: '03-keynesian-as', after: '## Two views of aggregate supply', svg: keynes(),
    alt: 'The Keynesian aggregate supply curve with price level on the vertical axis and real national output on the horizontal axis. It is horizontal where there is large spare capacity, rising as bottlenecks appear and vertical at full capacity. A rise in AD raises output with little price effect in the horizontal range, both output and prices in the rising range and only the price level in the vertical range.',
    caption: 'The effect of a rise in AD depends on which range of AS the economy is in.' },
  { name: '04-demand-and-supply-shocks', after: '## Demand-side and supply-side shocks', svg: shocks(),
    alt: 'Two aggregate demand and supply diagrams. In the demand-side shock, AD shifts left, so the price level and real output both fall. In the supply-side shock, SRAS shifts left, so the price level rises and real output falls, a combination called stagflation.',
    caption: 'A fall in AD lowers output and prices; a fall in SRAS lowers output but raises prices.' },
];
