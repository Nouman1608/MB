// Figures for AQA A Level Economics 7136, Price determination in a competitive market.
// Uses only the lesson's invented bicycle helmet market (Country H): Qd = 1,200 - 50P, Qs = -300 + 100P, and its elasticity table.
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

export const slug = 'aqa-a-level-economics-7136-price-determination-in-a-competitive-market';

// ---------- 1. Excess demand at a price of 8 ----------
function helmets() {
  const o = [];
  const X = (q) => 110 + q * 0.55, Y = (p) => 450 - p * 13.5;
  o.push(axes(110, 450, 690, 330, 'Helmets a week', 'Price'));
  [500, 700, 800].forEach((q) => o.push(tx(X(q), 472, String(q), C.muted, 14, 'middle', 400)));
  [8, 10].forEach((p) => o.push(tx(100, Y(p) + 5, String(p), C.muted, 14, 'end', 400)));
  o.push(poly([[X(0), Y(24)], [X(1150), Y(1)]], C.blue));
  o.push(poly([[X(0), Y(3)], [X(1200), Y(15)]], C.rust));
  o.push(tx(X(1150) + 8, Y(1) - 6, 'D', C.blue, 20));
  o.push(tx(X(1200) + 6, Y(15) + 5, 'S', C.rust, 20));
  o.push(dash(X(0), Y(10), X(700), Y(10), C.ink, 1.5));
  o.push(dash(X(700), Y(10), X(700), 450, C.ink, 1.5));
  o.push(dot(X(700), Y(10), C.mustard, 9));
  o.push(tx(X(740), Y(16), 'Equilibrium: P = 10, Q = 700', C.ink, 15));
  o.push(line(X(790), Y(16) + 8, X(700) + 6, Y(10) - 9, C.ink, 1.5));
  o.push(poly([[X(0), Y(8)], [X(800), Y(8)]], C.tealDark, 3, '8 6'));
  o.push(dash(X(500), Y(8), X(500), 450, C.ink, 1.5));
  o.push(dash(X(800), Y(8), X(800), 450, C.ink, 1.5));
  o.push(dot(X(500), Y(8), C.mustard, 7));
  o.push(dot(X(800), Y(8), C.mustard, 7));
  o.push(`<line x1="${X(500) + 10}" y1="${Y(8) + 34}" x2="${X(800) - 10}" y2="${Y(8) + 34}" stroke="${C.rust}" stroke-width="3" marker-end="url(#ahR)" marker-start="url(#ahR)"/>`);
  o.push(tx(X(500) - 10, Y(8) + 70, 'Excess demand 300', C.rust, 16, 'end'));
  o.push(tx(X(0) + 10, Y(8) + 22, 'Price stuck at 8', C.tealDark, 15));
  return finish('Country H: helmets and excess demand', 520, o, [
    'Qd = 1,200 − 50P and Qs = −300 + 100P give P = 10 and Q = 700.',
    'At a price of 8, Qd = 800 and Qs = 500: excess demand of 300, so the price would be bid up.',
    ['Markets are in disequilibrium whenever planned demand and supply differ at the current price.', TEAL],
  ]);
}

// ---------- 2. Three events ----------
function events() {
  const o = [];
  const D0 = (q) => 24 - q / 50, D1 = (q) => 30 - q / 50, S0 = (q) => 3 + q / 100, S1 = (q) => q / 100;
  const panelAt = (ox, title, curves, dots, ghost, lines, col) => {
    const x0 = ox + 40, y0 = 365, X = (q) => x0 + q * 0.16, Y = (p) => y0 - p * 5;
    o.push(panel(ox, 105, 260, 330, '#ffffff', col));
    o.push(tx(ox + 130, 135, title, col, 16, 'middle'));
    o.push(line(x0, y0, x0 + 200, y0, C.ink, 2.5));
    o.push(line(x0, y0, x0, y0 - 190, C.ink, 2.5));
    o.push(tx(x0 + 200, y0 + 18, 'Quantity', C.muted, 12.5, 'end'));
    o.push(tx(x0 - 4, y0 - 197, 'Price', C.muted, 12.5, 'start'));
    curves.forEach(([f, q1, c, w, da, lab, dy]) => {
      const a = 0, b = q1;
      o.push(poly([[X(a), Y(f(a))], [X(b), Y(f(b))]], c, w, da));
      o.push(tx(X(b) + 3, Y(f(b)) + (dy || 5), lab, c, 13));
    });
    ghost && o.push(dot(X(ghost[0]), Y(ghost[1]), '#ffffff', 6));
    dots.forEach(([q, p]) => o.push(dot(X(q), Y(p), C.mustard, 7)));
    lines.forEach((l, i) => o.push(tx(ox + 130, 395 + i * 20, l, C.ink, 14, 'middle', i === 0 ? 700 : 400)));
  };
  panelAt(40, 'Event 1: demand rises', [[D0, 1100, C.muted, 2.5, '5 4', 'D0', 5], [D1, 1100, C.blue, 3.5, '', 'D1', 5], [S0, 1100, C.rust, 3.5, '', 'S', 5]], [[900, 12]], [700, 10], ['P = 12, Q = 900', 'PES = 28.6 ÷ 20 = 1.43'], C.blue);
  panelAt(320, 'Event 2: supply rises', [[D0, 1100, C.blue, 3.5, '', 'D', 5], [S0, 1100, C.muted, 2.5, '5 4', 'S0', 5], [S1, 1100, C.tealDark, 3.5, '', 'S1', 12]], [[800, 8]], [700, 10], ['P = 8, Q = 800', 'PED = 14.3 ÷ (−20) = −0.71'], C.tealDark);
  panelAt(600, 'Both events together', [[D0, 1100, C.muted, 2.5, '5 4', 'D0', 5], [D1, 1100, C.blue, 3.5, '', 'D1', 16], [S0, 1100, C.muted, 2.5, '5 4', 'S0', -8], [S1, 1100, C.tealDark, 3.5, '', 'S1', 12]], [[1000, 10]], [700, 10], ['P = 10, Q = 1,000', 'Quantity +300, price unchanged'], C.rust);
  return finish('Country H: two shifts in the helmet market', 460, o, [
    'Start: P = 10, Q = 700. Hollow dot: the starting equilibrium. Event 1: Qd = 1,500 − 50P.',
    'Event 2: Qs = 100P. Total revenue falls from 7,000 to 6,400, as an inelastic PED predicts.',
    ['When both curves shift right, quantity certainly rises, but the effect on price is uncertain.', TEAL],
  ]);
}

// ---------- 3. Elasticity decides price versus quantity ----------
function elastic() {
  const o = [];
  const meet = (a, b) => { const x = (b.c - a.c) / (a.m - b.m); return [x, a.m * x + a.c]; };
  const draw = (ox, title, s, col) => {
    const x0 = ox + 55, y0 = 350;
    o.push(panel(ox, 105, 400, 275, '#ffffff', col));
    o.push(tx(ox + 200, 128, title, col, 16, 'middle'));
    o.push(line(x0, y0, x0 + 310, y0, C.ink, 2.5));
    o.push(line(x0, y0, x0, y0 - 190, C.ink, 2.5));
    o.push(tx(x0 + 310, y0 + 18, 'Quantity', C.muted, 12.5, 'end'));
    o.push(tx(x0 - 4, y0 - 197, 'Price', C.muted, 12.5, 'start'));
    // screen lines y = m x + c with x measured from x0, y from y0 (y up is negative)
    const d0 = { m: 0.6, c: -190 + 0 }, d1 = { m: 0.6, c: -190 - 30 };
    const dd0 = { m: 0.6, c: -150 }, dd1 = { m: 0.6, c: -195 + 0 };
    const D0 = { m: 0.55, c: -150 }, D1 = { m: 0.55, c: -190 };
    const p0 = meet(D0, s), p1 = meet(D1, s);
    const line2 = (L, xa, xb, c, w, da, lab) => { o.push(poly([[x0 + xa, y0 + L.m * xa + L.c], [x0 + xb, y0 + L.m * xb + L.c]], c, w, da)); o.push(tx(x0 + xb + 4, y0 + L.m * xb + L.c + 5, lab, c, 13)); };
    line2(D0, 20, 250, C.muted, 2.5, '5 4', 'D0');
    line2(D1, 25, 270, C.blue, 3.5, '', 'D1');
    line2(s, s.xa, s.xb, C.rust, 3.5, '', 'S');
    [p0, p1].forEach(([x, y]) => {
      o.push(dash(x0, y0 + y, x0 + x, y0 + y, C.ink, 1.5));
      o.push(dash(x0 + x, y0 + y, x0 + x, y0, C.ink, 1.5));
      o.push(dot(x0 + x, y0 + y, C.mustard, 7));
    });
  };
  draw(40, 'Demand rises, supply inelastic', { m: -3.2, c: 225, xa: 75, xb: 128 }, C.rust);
  draw(460, 'Demand rises, supply elastic', { m: -0.15, c: -35, xa: 15, xb: 280 }, C.tealDark);
  o.push(tx(240, 400, 'Mainly a rise in price', C.rust, 17, 'middle'));
  o.push(tx(660, 400, 'Mainly a rise in quantity', C.tealDark, 17, 'middle'));
  return finish('Elasticity decides how a shift shows up', 425, o, [
    'Inelastic supply (PES below 1): short-run supply of concert tickets, fresh fish or housing.',
    'Elastic supply: manufactured goods with spare capacity and stocks.',
    ['A supply shift with inelastic demand mainly changes price; with elastic demand, quantity.', TEAL],
  ]);
}

// ---------- 4. YED and XED values ----------
function values() {
  const o = [];
  const X = (v) => 450 + v * 180;
  const row = (y, title, zones, pts) => {
    o.push(tx(60, y - 62, title, C.ink, 18));
    o.push(line(X(-2), y, X(2), y, C.ink, 3));
    [-2, -1, 0, 1, 2].forEach((v) => {
      o.push(line(X(v), y - 8, X(v), y + 8, C.ink, 2));
      o.push(tx(X(v), y + 30, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v), C.muted, 14, 'middle', 400));
    });
    zones.forEach(([x, s, col]) => o.push(tx(x, y + 92, s, col, 15, 'middle')));
    pts.forEach(([v, s, col, up, anch]) => {
      o.push(dot(X(v), y, col, 10));
      o.push(tx(X(v) + (anch === 'end' ? 8 : anch === 'start' ? -8 : 0), y + (up ? -22 : 56) + (up ? 0 : 0), s, col, 15, anch));
    });
  };
  row(185, 'Income elasticity of demand (YED)', [[X(-1), 'Negative: inferior good', C.rust], [X(1), 'Positive: normal good', C.tealDark]],
    [[1.8, 'Restaurant meals +1.8', C.tealDark, true, 'end'], [0.3, 'Bread +0.3', C.tealDark, true, 'middle'], [-0.4, 'Bus travel −0.4', C.rust, true, 'middle']]);
  row(385, 'Cross elasticity of demand (XED)', [[X(-1), 'Negative: complements', C.rust], [X(1), 'Positive: substitutes', C.tealDark]],
    [[-1.3, 'Games consoles and games −1.3', C.rust, true, 'start'], [0, 'Umbrellas and bread 0', C.muted, false, 'middle'], [0.6, 'Tea and coffee +0.6', C.tealDark, true, 'start']]);
  return finish('Reading income and cross elasticity values', 505, o, [
    'The sign tells you the type of good; the size tells you how strongly demand responds.',
    '4% income growth: restaurant demand up about 7.2%, bus travel down about 1.6%.',
    ['Ceteris paribus; all data in the lesson are invented.', TEAL],
  ]);
}

export const figures = [
  { name: '01-excess-demand', after: '## The adjustment process in words', svg: helmets(),
    alt: 'Supply and demand diagram for the invented helmet market in Country H. Demand and supply meet at a price of 10 and a quantity of 700 helmets a week. At a price of 8, quantity demanded is 800 and quantity supplied is 500, an excess demand of 300 helmets, so the price would be bid up.',
    caption: 'At a price below equilibrium there is excess demand, which pushes the price up.' },
  { name: '02-two-shifts', after: '## Worked example: equilibrium algebra with two shifts (invented)', svg: events(),
    alt: 'Three small supply and demand diagrams for the helmet market starting from a price of 10 and quantity of 700. When demand rises, price rises to 12 and quantity to 900. When supply rises, price falls to 8 and quantity rises to 800. When both shift right together, price stays at 10 and quantity rises to 1,000.',
    caption: 'A demand shift, a supply shift and both together in the helmet market.' },
  { name: '03-elasticity-and-shifts', after: '## Elasticity decides how a shift shows up', svg: elastic(),
    alt: 'Two diagrams of the same rightward demand shift. With inelastic, steep supply the shift mainly raises price. With elastic, flat supply it mainly raises quantity.',
    caption: 'The same demand shift mainly raises price if supply is inelastic, and quantity if it is elastic.' },
  { name: '04-yed-and-xed-values', after: '### Interpreting income and cross elasticity values (invented data)', svg: values(),
    alt: 'Two number lines. Income elasticity of demand: bus travel at minus 0.4 is an inferior good, while bread at plus 0.3 and restaurant meals at plus 1.8 are normal goods. Cross elasticity of demand: games consoles and games at minus 1.3 are strong complements, umbrellas and bread at 0 are unrelated, and tea and coffee at plus 0.6 are substitutes but not close ones.',
    caption: 'The sign of YED and XED identifies the type of good or relationship.' },
];
