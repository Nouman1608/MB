// Figures for AQA AS Economics 7135, 3.1.4 Competitive and concentrated markets.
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
export const slug = 'aqa-as-level-economics-7135-competitive-and-concentrated-markets';
const TEAL = { fill: C.tealDark };

// ---------- 1. Market structures ----------
function structures() {
  const o = [];
  const cols = [
    ['Perfect', 'competition', ['Very many'], ['Identical'], ['Free'], ['None (price taker)'], C.tealLight],
    ['Many firms,', 'differentiated', ['Many'], ['Differentiated'], ['Fairly easy'], ['Some'], C.teal],
    ['A few', 'large firms', ['Few dominate'], ['Identical or', 'differentiated'], ['Barriers'], ['Considerable'], C.cream],
    ['Pure', 'monopoly', ['One'], ['Unique, no close', 'substitute'], ['Very high', 'barriers'], ['Greatest'], C.mustard],
  ];
  const labels = ['Number of firms', 'Product', 'Entry', 'Price-setting power'];
  cols.forEach((c, i) => {
    const x = 30 + i * 213, w = 200, y = 100;
    o.push(rect(x, y, w, 375, '#ffffff', C.panelEdge, 2, 12));
    o.push(rect(x, y, w, 62, c[6], C.panelEdge, 2, 12));
    o.push(tx(x + w / 2, y + 28, c[0], C.ink, 17, 'middle'));
    o.push(tx(x + w / 2, y + 50, c[1], C.ink, 17, 'middle'));
    for (let r = 0; r < 4; r++) {
      const yy = y + 92 + r * 68;
      o.push(tx(x + 14, yy, labels[r], C.muted, 13, 'start', 400));
      c[2 + r].forEach((s, k) => o.push(tx(x + 14, yy + 20 + k * 19, s, C.ink, 16, 'start', 700)));
    }
  });
  o.push(arrow(60, 505, 840, 505, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(tx(450, 533, 'Fewer firms and higher barriers to entry give more price-setting power', C.tealDark, 16, 'middle'));
  return finish('Telling market structures apart', 560, o, [
    'Three factors tell structures apart: number of firms, product differentiation and ease of entry.',
    'Use them when classifying a market from data, e.g. the four largest firms hold most of the market.',
    ['Branded products and large sums needed to enter make a market concentrated.', TEAL],
  ]);
}

// ---------- 2. Concentration ratios ----------
function concentration() {
  const o = [];
  const data = [['A', 31, C.tealDark, '#ffffff'], ['B', 24, C.blue, '#ffffff'], ['C', 17, C.teal, C.ink], ['D', 9, C.cream, C.ink], ['E', 7, C.mustard, C.ink], ['Others', 12, C.rock, C.ink]];
  const x0 = 50, k = 8, y = 220, h = 80;
  let x = x0;
  data.forEach(([n, v, fill, col]) => {
    o.push(rect(x, y, v * k, h, fill, C.ink, 2.5, 0));
    o.push(tx(x + (v * k) / 2, y + 34, n, col, n === 'Others' ? 16 : 20, 'middle'));
    o.push(tx(x + (v * k) / 2, y + 60, v + '%', col, 17, 'middle', 400));
    x += v * k;
  });
  const bracket = (xa, xb, yb, label, col) => {
    o.push(line(xa, yb, xb, yb, col, 3));
    o.push(line(xa, yb, xa, yb + 14, col, 3));
    o.push(line(xb, yb, xb, yb + 14, col, 3));
    o.push(tx((xa + xb) / 2, yb - 12, label, col, 18, 'middle'));
  };
  bracket(x0, x0 + 72 * k, 180, 'CR3 = 31 + 24 + 17 = 72%', C.tealDark);
  bracket(x0, x0 + 88 * k, 120, 'CR5 = 72 + 9 + 7 = 88%', C.rust);
  o.push(tx(450, 342, 'Market shares in a country’s mobile phone network market (% of sales)', C.muted, 16, 'middle', 400));
  return finish('Concentration ratios', 380, o, [
    'The three largest firms supply nearly three-quarters of the market: highly concentrated.',
    'A ratio does not show how shares are split among the top firms, or how easy entry is.',
    ['It is evidence of potential market power, not proof of it.', TEAL],
  ]);
}

// ---------- 3. Monopoly price on a demand curve ----------
const X = (q) => 110 + q * 0.5, Y = (p) => 440 - p * 40;
function monopoly() {
  const o = [];
  o.push(`<polygon points="${X(700)},${Y(6)} ${X(1100)},${Y(4)} ${X(700)},${Y(4)}" fill="${C.cream}" stroke="none"/>`);
  o.push(axes(110, 440, 700, 335, 'Quantity', 'Price'));
  [[4, '4'], [6, '6']].forEach(([p, l]) => o.push(tx(102, Y(p) + 5, l, C.muted, 15, 'end', 400)));
  [[700, '700'], [1100, '1,100']].forEach(([q, l]) => o.push(tx(X(q), 464, l, C.muted, 15, 'middle', 400)));
  o.push(dash(X(0), Y(6), X(700), Y(6), C.ink, 1.5));
  o.push(dash(X(0), Y(4), X(1100), Y(4), C.ink, 1.5));
  o.push(dash(X(700), Y(6), X(700), 440, C.ink, 1.5));
  o.push(dash(X(1100), Y(4), X(1100), 440, C.ink, 1.5));
  o.push(poly([[X(300), Y(8)], [X(1400), Y(2.5)]], C.blue));
  o.push(tx(X(1400) + 6, Y(2.5) + 5, 'Demand', C.blue, 19));
  o.push(dot(X(700), Y(6), C.rust, 9));
  o.push(dot(X(1100), Y(4), C.mustard, 9));
  o.push(tx(X(700) + 12, Y(6) - 14, 'Monopoly price 6, quantity 700', C.rust, 16));
  o.push(tx(X(1100) + 14, Y(4) - 34, 'Competitive price 4,', C.olive, 16));
  o.push(tx(X(1100) + 14, Y(4) - 14, 'quantity 1,100', C.olive, 16));
  o.push(tx(X(700) + 10, Y(4) + 58, 'Buyers who valued the good', C.ink, 14, 'start', 400));
  o.push(tx(X(700) + 10, Y(4) + 76, 'at 4 to 6 no longer buy', C.ink, 14, 'start', 400));
  o.push(arrow(X(700) + 60, Y(4) + 40, X(700) + 60, Y(4) + 12, { color: C.ink, w: 2 }));
  return finish('A monopolist raises price: output falls', 520, o, [
    'Moving up the demand curve from a price of 4 to 6, quantity bought falls from 1,100 to 700.',
    'Fewer resources go into the good than consumers want at the competitive price: a misallocation.',
    ['At AS this uses a demand curve only; the theory-of-firm diagrams are not required.', TEAL],
  ]);
}

// ---------- 4. LRAC and economies of scale ----------
function lrac() {
  const o = [];
  const Yc = (c) => 440 - c * 60;
  const P = [[250, 100], [310, 200], [400, 262], [780, 268]];
  const bz = (tt) => {
    const u = 1 - tt;
    return [0, 1].map((i) => u ** 3 * P[0][i] + 3 * u * u * tt * P[1][i] + 3 * u * tt * tt * P[2][i] + tt ** 3 * P[3][i]);
  };
  const findT = (yt) => { let best = 0, d = 1e9; for (let i = 0; i <= 2000; i++) { const p = bz(i / 2000); const e = Math.abs(p[1] - yt); if (e < d) { d = e; best = i / 2000; } } return bz(best); };
  o.push(axes(110, 440, 700, 320, 'Output (not to scale)', 'Average cost'));
  o.push(path(`M${P[0][0]},${P[0][1]} C${P[1][0]},${P[1][1]} ${P[2][0]},${P[2][1]} ${P[3][0]},${P[3][1]}`, { stroke: C.blue, w: 4 }));
  o.push(tx(790, 262, 'LRAC', C.blue, 19, 'end'));
  [[3, '3'], [4, '4'], [5, '5']].forEach(([c, l]) => o.push(tx(102, Yc(c) + 5, l, C.muted, 15, 'end', 400)));
  const a = findT(Yc(5)), b = findT(Yc(3));
  o.push(dash(110, Yc(5), a[0], Yc(5), C.ink, 1.5)); o.push(dash(a[0], Yc(5), a[0], 440, C.ink, 1.5));
  o.push(dash(110, Yc(3), b[0], Yc(3), C.ink, 1.5)); o.push(dash(b[0], Yc(3), b[0], 440, C.ink, 1.5));
  o.push(dash(110, Yc(4), 790, Yc(4), C.rust, 2.5));
  o.push(tx(790, Yc(4) - 10, 'Monopolist could sell at 4 (cost 3 + margin 1)', C.rust, 15, 'end'));
  o.push(dot(a[0], a[1], C.mustard, 9)); o.push(dot(b[0], b[1], C.mustard, 9));
  o.push(tx(a[0] + 16, a[1] - 14, 'Each of 20 small firms: 5,000 units, cost 5', C.ink, 15));
  o.push(tx(b[0] - 14, b[1] + 34, 'One large firm: 100,000 units, cost 3', C.ink, 15, 'end'));
  return finish('Economies of scale on an LRAC curve', 490, o, [
    'The large firm sits further down its LRAC curve: cost 3 against 5 for each small firm.',
    'Even with a profit margin of 1 per unit, it could sell at 4, below the small firms’ cost.',
    ['High profits might also fund research, so monopoly may bring more innovation.', TEAL],
  ]);
}

export const figures = [
  { name: '01-market-structures', after: '## 3.1.4.1 Telling market structures apart', svg: structures(),
    alt: 'Four cards comparing market structures. Perfect competition: very many firms, identical product, free entry, no price-setting power. Many firms with differentiated products: many firms, differentiated product, fairly easy entry, some price-setting power. A few large firms: few dominate, identical or differentiated product, barriers to entry, considerable power. Pure monopoly: one firm, unique product, very high barriers, greatest power.',
    caption: 'Market structures differ by number of firms, product differentiation and ease of entry.' },
  { name: '02-concentration-ratios', after: '### Worked example: concentration ratios', svg: concentration(),
    alt: 'A single bar showing mobile phone network market shares: firm A 31 percent, B 24, C 17, D 9, E 7 and all others 12. A bracket over the first three firms shows the three-firm concentration ratio of 72 percent, and a longer bracket over the first five shows the five-firm ratio of 88 percent.',
    caption: 'CR3 is 72% and CR5 is 88%: the market is highly concentrated.' },
  { name: '03-monopoly-demand-curve', after: '### Using a demand curve, not the theory-of-firm diagram', svg: monopoly(),
    alt: 'A downward-sloping demand curve with price on the vertical axis and quantity on the horizontal axis. At the competitive price of 4 the quantity bought is 1,100. At the higher monopoly price of 6 the quantity falls to 700. The shaded triangle shows buyers who valued the good at between 4 and 6 and no longer buy.',
    caption: 'Raising price from 4 to 6 moves the market up its demand curve and cuts quantity from 1,100 to 700.' },
  { name: '04-lrac-economies-of-scale', after: '### Using a long-run average cost curve to show benefits', svg: lrac(),
    alt: 'A downward-sloping long-run average cost curve. Each of 20 small firms producing 5,000 units has an average cost of 5, higher on the curve. One large firm producing 100,000 units has an average cost of 3, lower on the curve. A dashed line at 4 shows a price the large firm could charge with a margin of 1 that is still below the small firms cost.',
    caption: 'One large firm lower down the LRAC curve can price below the small firms’ average cost.' },
];
