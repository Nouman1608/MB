// Figures for AQA AS Economics 7135, 3.1.2 Price determination in a competitive market.
// Oat-drink market from the lesson: Qd = 300 - 8P, Qs = -60 + 12P; demand rises by 40 at every price (Qd = 340 - 8P).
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
export const slug = 'aqa-as-level-economics-7135-price-determination-in-a-competitive-market';
const TEAL = { fill: C.tealDark };

// ---------- 1. Oat drinks: demand rises ----------
// Q 0..340 thousand litres a week, P 0..40 N$.
const X = (q) => 110 + q * 2, Y = (p) => 440 - p * 8;
const D0 = (q) => (300 - q) / 8, D1 = (q) => (340 - q) / 8, S0 = (q) => (q + 60) / 12;
const seg = (f, a, b) => [[X(a), Y(f(a))], [X(b), Y(f(b))]];
function oat() {
  const o = [];
  o.push(axes(110, 440, 700, 335, 'Quantity (thousand litres a week)', 'Price (N$)'));
  [[18, '18'], [20, '20']].forEach(([p, l]) => o.push(tx(102, Y(p) + 5, l, C.muted, 14, 'end', 400)));
  [[156, '156'], [180, '180'], [196, '196']].forEach(([q, l]) => o.push(tx(X(q), 462, l, C.muted, 14, 'middle', 400)));
  o.push(dash(X(0), Y(18), X(196), Y(18), C.ink, 1.5));
  o.push(dash(X(0), Y(20), X(180), Y(20), C.ink, 1.5));
  o.push(dash(X(156), Y(18), X(156), 440, C.ink, 1.5));
  o.push(dash(X(180), Y(20), X(180), 440, C.ink, 1.5));
  o.push(dash(X(196), Y(18), X(196), 440, C.ink, 1.5));
  o.push(poly(seg(D0, 0, 300), C.blue));
  o.push(poly(seg(D1, 20, 320), C.tealDark));
  o.push(poly(seg(S0, 0, 330), C.rust));
  o.push(dot(X(156), Y(18), C.mustard, 9));
  o.push(dot(X(180), Y(20), C.mustard, 9));
  o.push(tx(X(156) - 12, Y(18) + 26, 'E0', C.ink, 17, 'end'));
  o.push(tx(X(180) + 14, Y(20) - 12, 'E1', C.ink, 17));
  o.push(tx(X(300) + 4, Y(0) - 8, 'D0', C.blue, 19));
  o.push(tx(X(320) + 6, Y(D1(320)) - 10, 'D1', C.tealDark, 19));
  o.push(tx(X(330) + 6, Y(S0(330)) + 5, 'S', C.rust, 20));
  o.push(arrow(X(156) + 12, Y(18), X(196) - 6, Y(18), { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(tx(X(196) + 14, Y(18) + 4, 'Excess demand of 40 at P = 18', C.rust, 15));
  return finish('Oat drinks: a rise in demand', 500, o, [
    'Demand rises by 40 at every price: Qd = 340 − 8P, so equilibrium moves from 18 to 20.',
    'Quantity rises from 156 to 180 thousand litres; at 18 there is excess demand of 40.',
    ['Sellers raise the price: quantity supplied extends and quantity demanded contracts.', TEAL],
  ], 'Qd = 300 − 8P, Qs = −60 + 12P');
}

// ---------- 2. The five linkages ----------
function box(x, y, w, h, lines, fill, edge = C.panelEdge, col = C.ink, weight = 400) {
  const lh = 20, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + 5;
  return rect(x, y, w, h, fill, edge, 2, 10) + lines.map((s, i) => tx(x + w / 2, y0 + i * lh, s, col, 16, 'middle', i === 0 ? weight : 400)).join('');
}
function linkages() {
  const o = [];
  const rows = [
    ['Joint demand', 'goods bought together', ['Price of printers', 'falls'], ['Demand for ink', 'cartridges rises']],
    ['Substitutes', 'same want', ['Price of rail fares', 'rises'], ['Demand for coach', 'travel rises']],
    ['Composite demand', 'one good, many uses', ['More land used', 'for housing'], ['Less land for farming,', 'so farm rents rise']],
    ['Derived demand', 'input needed for output', ['Demand for new', 'homes rises'], ['Demand for bricklayers', 'and bricks rises']],
    ['Joint supply', 'one process, two goods', ['More beef', 'produced'], ['More hides supplied, so', 'the price of leather falls']],
  ];
  rows.forEach(([name, sub, a, b], i) => {
    const y = 100 + i * 78;
    o.push(box(30, y, 215, 62, [name, sub], C.tealLight, C.teal, C.ink, 700));
    o.push(box(275, y, 250, 62, a, '#ffffff'));
    o.push(arrow(528, y + 31, 592, y + 31, { color: C.tealDark, marker: 'ahT', w: 3 }));
    o.push(box(600, y, 270, 62, b, C.cream, C.mustard));
  });
  return finish('The five linkages between markets', 500, o, [
    'Joint demand and joint supply are often confused.',
    'Joint demand: the link runs through consumers, who buy the goods together.',
    ['Joint supply: the link runs through producers; one production process creates both goods.', TEAL],
  ]);
}

// ---------- 3. Simultaneous shifts ----------
function mini(ox, shD, shS, title, sub) {
  const oy = 435, a = (x, y) => [ox + x, 150 + y];
  const o = [];
  o.push(tx(ox + 190, 108, title, C.ink, 19, 'middle'));
  o.push(tx(ox + 190, 130, sub, C.muted, 15, 'middle', 400));
  o.push(axes(ox, oy, 370, 280, 'Quantity', 'Price'));
  const D = (sh) => { const x1 = Math.min(sh + 300, 360); return [a(sh, 40), a(x1, 40 + 0.8 * (x1 - sh))]; };
  const S = (sh) => { const x0 = Math.max(sh, 0), x1 = Math.min(sh + 300, 360); return [a(x0, 260 - 0.8 * (x0 - sh)), a(x1, 260 - 0.8 * (x1 - sh))]; };
  const mx = (dd, ss) => 137.5 + 0.5 * (dd + ss), my = (dd, ss) => 40 + 0.8 * (mx(dd, ss) - dd);
  o.push(poly(D(0), C.blue, 3.5)); o.push(poly(S(0), C.rust, 3.5));
  o.push(poly(D(shD), C.tealDark, 3.5)); o.push(poly(S(shS), C.olive, 3.5));
  const e0 = a(mx(0, 0), my(0, 0)), e1 = a(mx(shD, shS), my(shD, shS));
  o.push(dash(ox, e0[1], e0[0], e0[1], C.muted, 1.5)); o.push(dash(e0[0], e0[1], e0[0], oy, C.muted, 1.5));
  o.push(dash(ox, e1[1], e1[0], e1[1], C.ink, 1.5)); o.push(dash(e1[0], e1[1], e1[0], oy, C.ink, 1.5));
  o.push(dot(e0[0], e0[1], C.cream, 8)); o.push(dot(e1[0], e1[1], C.mustard, 9));
  o.push(tx(ox + 8, 150 + 30, 'D0', C.blue, 16)); o.push(tx(ox + shD + 8, 150 + 30, 'D1', C.tealDark, 16));
  const s0end = a(300, 260 - 0.8 * 300), s1end = S(shS)[1];
  o.push(shS < 0 ? tx(s0end[0] + 10, s0end[1] + 14, 'S0', C.rust, 16) : tx(s0end[0] - 30, s0end[1] - 6, 'S0', C.rust, 16, 'end'));
  o.push(shS < 0 ? tx(s1end[0] - 10, s1end[1] - 6, 'S1', C.olive, 16, 'end') : tx(s1end[0] + 8, s1end[1] + 5, 'S1', C.olive, 16));
  return o.join('\n');
}
function shifts() {
  const o = [];
  o.push(mini(40, 70, 35, 'Demand rises and supply rises', 'Quantity rises; price uncertain'));
  o.push(mini(490, 50, -30, 'Demand rises and supply falls', 'Price rises; quantity uncertain'));
  return finish('Both curves shift at once', 495, o, [
    'One of price or quantity is certain; the other depends on the size of the shifts.',
    'Left diagram drawn with the larger demand shift, so price rises; a larger supply shift would lower it.',
    ['In a data question, use the figures to decide which shift was larger.', TEAL],
  ]);
}

export const figures = [
  { name: '01-oat-drinks-demand-rise', after: '## Worked example: one market, all six parts', svg: oat(),
    alt: 'Supply and demand diagram for Country N oat drinks, with price in N dollars and quantity in thousand litres a week. Demand D0 and supply S meet at a price of 18 and quantity of 156. Demand rises by 40 at every price to D1, giving a new equilibrium at a price of 20 and quantity of 180. At the old price of 18 there is excess demand of 40.',
    caption: 'A rise in demand for oat drinks: excess demand at the old price pushes price from 18 to 20.' },
  { name: '02-five-linkages', after: '## The five linkages in 3.1.2.6', svg: linkages(),
    alt: 'Five rows each showing a chain between markets: joint demand (printer price falls, demand for ink cartridges rises), substitutes (rail fares rise, demand for coach travel rises), composite demand (more land for housing, farm rents rise), derived demand (demand for new homes rises, demand for bricklayers and bricks rises) and joint supply (more beef, more hides supplied, leather price falls).',
    caption: 'The five linkages between markets, each with its chain from the lesson.' },
  { name: '03-simultaneous-shifts', after: '## Simultaneous shifts', svg: shifts(),
    alt: 'Two supply and demand diagrams. In the first, demand and supply both shift right, so quantity rises while the price change is uncertain. In the second, demand shifts right and supply shifts left, so price rises while the change in quantity is uncertain.',
    caption: 'When demand and supply both shift, one of price and quantity is certain and the other is not.' },
];
