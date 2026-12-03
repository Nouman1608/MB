// Figures for AQA A Level Economics 7136, Economic performance.
// Uses only the lesson's invented numbers: potential output 2,000 billion; MV = PQ with M = 500, V = 4, Q = 1,000.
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

export const slug = 'aqa-a-level-economics-7136-economic-performance';

// ---------- 1. Output gap ----------
function gap() {
  const o = [];
  const Y = (g) => 450 - (g - 1940) * (300 / 130);
  o.push(`<line x1="120" y1="450" x2="120" y2="130" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(tx(110, 118, 'Real GDP (billion)', C.ink, 18, 'start'));
  o.push(dash(120, Y(2000), 590, Y(2000), C.ink, 2.5));
  o.push(tx(130, Y(2000) - 10, 'Potential output: 2,000', C.ink, 16));
  // negative gap
  o.push(rect(230, Y(2000), 70, Y(1960) - Y(2000), '#f3d9c8', C.rust, 2.5, 0));
  o.push(dot(265, Y(1960), C.mustard, 10));
  o.push(tx(265, Y(1960) + 34, 'Actual 1,960', C.ink, 16, 'middle'));
  o.push(tx(265, Y(2000) + 28, '−40', C.rust, 18, 'middle'));
  // positive gap
  o.push(rect(430, Y(2050), 70, Y(2000) - Y(2050), C.tealLight, C.tealDark, 2.5, 0));
  o.push(dot(465, Y(2050), C.mustard, 10));
  o.push(tx(465, Y(2050) - 18, 'Actual 2,050', C.ink, 16, 'middle'));
  o.push(tx(465, Y(2000) - 12, '+50', C.tealDark, 18, 'middle'));
  o.push(tx(265, 452 + 36, '−2.0%', C.rust, 22, 'middle'));
  o.push(tx(265, 452 + 58, 'negative output gap', C.rust, 15, 'middle'));
  o.push(tx(465, 452 + 36, '+2.5%', C.tealDark, 22, 'middle'));
  o.push(tx(465, 452 + 58, 'positive output gap', C.tealDark, 15, 'middle'));
  o.push(panel(625, 150, 235, 250));
  o.push(tx(641, 182, 'Output gap =', C.ink, 16));
  o.push(tx(641, 204, '(actual − potential)', C.ink, 16, 'start', 400));
  o.push(tx(641, 226, '÷ potential × 100', C.ink, 16, 'start', 400));
  o.push(tx(641, 266, 'Potential output cannot', C.muted, 15, 'start', 400));
  o.push(tx(641, 286, 'be observed directly. It', C.muted, 15, 'start', 400));
  o.push(tx(641, 306, 'is estimated, so a', C.muted, 15, 'start', 400));
  o.push(tx(641, 326, 'measured gap is uncertain', C.muted, 15, 'start', 400));
  o.push(tx(641, 346, 'and often revised.', C.muted, 15, 'start', 400));
  return finish('Country P: the output gap', 535, o, [
    'Actual 1,960: −40 ÷ 2,000 = −2.0%, real GDP below productive potential.',
    'Actual 2,050: +50 ÷ 2,000 = +2.5%, real GDP above potential.',
    ['A negative output gap is not negative growth: real GDP can grow while still below potential.', TEAL],
  ]);
}

// ---------- 2. Phillips curves ----------
function phillips() {
  const o = [];
  const X0 = 130, XN = 330;
  const f = (a, b) => (x) => 440 - (a + b / (x - X0));
  const s0 = f(30, 7000), s1 = f(120, 7000);
  const curve = (fn, col) => poly(Array.from({ length: 22 }, (_, i) => { const x = 190 + i * 19.5; return [x, +fn(x).toFixed(1)]; }), col, 4);
  o.push(axes(130, 440, 480, 310, 'Unemployment rate', 'Inflation rate'));
  o.push(line(XN, 440, XN, 140, C.tealDark, 4));
  o.push(tx(XN, 128, 'Long-run Phillips curve', C.tealDark, 16, 'middle'));
  o.push(tx(XN, 480, 'Natural rate', C.tealDark, 15, 'middle'));
  o.push(curve(s0, C.blue));
  o.push(curve(s1, C.rust));
  o.push(tx(555, s0(555) - 10, 'SRPC', C.blue, 17, 'middle'));
  o.push(tx(555, s1(555) - 10, 'SRPC shifted up', C.rust, 17, 'middle'));
  const p1 = [XN, s0(XN)], p2 = [230, s0(230)], p3 = [XN, s1(XN)];
  o.push(arrow(p1[0] - 10, p1[1] - 2, p2[0] + 10, p2[1] + 5, { color: C.ink, w: 2.5 }));
  o.push(arrow(p2[0] + 6, p2[1] - 10, p3[0] - 12, p3[1] + 6, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(dot(...p1, C.mustard, 11));
  o.push(dot(...p2, C.mustard, 11));
  o.push(dot(...p3, C.mustard, 11));
  [['1', p1, [14, 30]], ['2', p2, [-30, 26]], ['3', p3, [14, -12]]].forEach(([l, p, d]) => o.push(tx(p[0] + d[0], p[1] + d[1], l, C.ink, 20, 'start')));
  o.push(panel(640, 150, 225, 275));
  [['1  Start at the natural rate.', 0], ['2  Raising AD takes', 1], ['    unemployment below it;', 1], ['    inflation rises.', 1], ['3  Workers expect the', 2], ['    inflation and demand', 2], ['    higher wages. The', 2], ['    SRPC shifts up and', 2], ['    unemployment drifts back', 2], ['    to the natural rate.', 2]].forEach(([s, g], i) => o.push(tx(654, 184 + i * 23 + (i > 0 ? 10 : 0) + (i > 3 ? 10 : 0), s, C.ink, 14.5, 'start', 400)));
  return finish('The short-run and long-run Phillips curves', 520, o, [
    'In the short run there is a trade-off between unemployment and inflation.',
    'Repeating the push leaves the long-run curve vertical at the natural rate.',
    ['In the long run there is no trade-off: the long-run Phillips curve is not downward sloping.', TEAL],
  ]);
}

// ---------- 3. Reading the cycle ----------
function cycle() {
  const o = [];
  const tr = (x) => 235 - (x - 110) * 0.05;
  const wv = (x) => tr(x) - 62 * Math.cos((2 * Math.PI * (x - 180)) / 600);
  o.push(axes(110, 330, 700, 220, 'Time', 'Real GDP'));
  o.push(dash(110, tr(110), 790, tr(790), C.ink, 2.5));
  o.push(tx(792, tr(790) - 8, 'Trend', C.ink, 15, 'end'));
  o.push(poly(Array.from({ length: 62 }, (_, i) => { const x = 180 + i * 10; return [x, +wv(x).toFixed(1)]; }), C.blue, 4.5));
  const phases = [['Boom', 180, wv(180) - 22], ['Downturn', 380, wv(290) - 6], ['Recession', 480, wv(480) + 32], ['Recovery', 590, wv(640) - 36]];
  const cols = [C.mustard, C.rust, C.tealDark, C.blue];
  phases.forEach(([l, x, y], i) => o.push(tx(x, y, l, cols[i], 18, 'middle')));
  const info = [
    ['Boom', ['Output gap: positive,', 'widening', 'Unemployment: low,', 'falling', 'Inflation: rising']],
    ['Downturn', ['Growth: slowing,', 'below trend', 'Output gap: narrowing', 'Unemployment: starting', 'to rise']],
    ['Recession', ['Growth: negative', 'Output gap: negative,', 'widening', 'Unemployment: rising', 'Inflation: falling']],
    ['Recovery', ['Growth: positive,', 'rising', 'Output gap: negative', 'but narrowing', 'Unemployment: high,', 'then falling']],
  ];
  info.forEach(([h, ls], i) => {
    const x = 50 + i * 205;
    o.push(panel(x, 385, 190, 190, '#ffffff', cols[i]));
    o.push(tx(x + 16, 414, h, cols[i], 17));
    ls.forEach((s, j) => o.push(tx(x + 16, 440 + j * 22, s, C.ink, 14, 'start', 400)));
  });
  return finish('Reading the economic cycle from indicators', 595, o, [
    'Use real GDP, inflation, unemployment and investment to identify the phase.',
    'Unemployment usually lags output: firms hesitate to hire until sure of the recovery.',
    ['Boom: investment strong. Downturn: investment falling. Recession: weak. Recovery: picking up.', TEAL],
  ]);
}

// ---------- 4. Equation of exchange ----------
function mvpq() {
  const o = [];
  const cols = [
    ['Start', 'M = 500', 'V = 4', 'Q = 1,000', 'PQ = 2,000', 'P = 2.0', 2.0, C.blue],
    ['M rises 10%', 'M = 550', 'V = 4', 'Q = 1,000', 'PQ = 2,200', 'P = 2.2', 2.2, C.rust],
    ['M +10%, Q +3%', 'M = 550', 'V = 4', 'Q = 1,030', 'PQ = 2,200', 'P ≈ 2.14', 2.14, C.tealDark],
  ];
  const base = 480, sc = 72;
  o.push(line(60, base, 840, base, C.ink, 2.5));
  cols.forEach(([h, m, v, q, pq, p, val, col], i) => {
    const x = 60 + i * 265;
    o.push(panel(x, 110, 245, 165, '#ffffff', col));
    o.push(tx(x + 122, 140, h, col, 18, 'middle'));
    [m, v, q, pq].forEach((s, j) => o.push(tx(x + 30, 172 + j * 26, s, C.ink, 16, 'start', 400)));
    o.push(rect(x + 70, base - val * sc, 105, val * sc, col, C.ink, 2.5, 0));
    o.push(tx(x + 122, base - val * sc - 10, p, C.ink, 20, 'middle'));
  });
  o.push(tx(60, 502, 'Bars show the price level P (MV = PQ, with V unchanged).', C.muted, 14, 'start', 400));
  return finish('Quantity theory: MV = PQ and the price level', 530, o, [
    'MV = PQ: with V and Q fixed, P = MV ÷ Q, so P rises in proportion to M.',
    'M +10% gives P = 2,200 ÷ 1,000 = 2.2, a 10% rise in prices.',
    ['If Q also grows 3%, P = 2,200 ÷ 1,030 ≈ 2.14, a rise of about 6.8%.', TEAL],
  ]);
}

export const figures = [
  { name: '01-output-gap', after: '## The output gap', svg: gap(),
    alt: 'Vertical scale of real GDP in billion for Country P with potential output of 2,000 shown as a dashed line. Actual output of 1,960 lies below it, a gap of minus 40, which is minus 2.0 per cent, a negative output gap. Actual output of 2,050 lies above it, a gap of plus 50, which is plus 2.5 per cent, a positive output gap.',
    caption: 'Output gap for Country P: potential output 2,000 billion.' },
  { name: '02-phillips-curves', after: '## Conflicts and the Phillips curves', svg: phillips(),
    alt: 'Phillips curve diagram with unemployment rate on the horizontal axis and inflation rate on the vertical axis. A vertical long-run Phillips curve sits at the natural rate. Starting at the natural rate (1), raising AD moves the economy along the short-run Phillips curve to lower unemployment and higher inflation (2). Expectations then shift the short-run curve up and unemployment returns to the natural rate at higher inflation (3).',
    caption: 'Pushing unemployment below the natural rate raises inflation without a lasting gain.' },
  { name: '03-cycle-indicators', after: '## Reading the cycle from indicators', svg: cycle(),
    alt: 'A wave of real GDP around a dashed trend line with four phases labelled: boom at the peak, downturn on the way down, recession at the trough and recovery on the way up. Under each phase, a panel lists real GDP growth, the output gap, unemployment, inflation and investment as set out in the lesson.',
    caption: 'The four phases of the cycle and the indicators that identify them.' },
  { name: '04-equation-of-exchange', after: '## Inflation: causes and the quantity theory', svg: mvpq(),
    alt: 'Three columns using MV = PQ with V equal to 4. Start: M 500, Q 1,000, PQ 2,000, P 2.0. M rises 10 per cent to 550: PQ 2,200 and P 2.2. M at 550 and Q growing 3 per cent to 1,030: P about 2.14, a rise of about 6.8 per cent. Bars show the price level in each case.',
    caption: 'The quantity theory: a rise in M raises the price level unless output grows.' },
];
