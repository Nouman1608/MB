// Figures for OCR A Level Business H431, Demand and supply: excess supply and shortage; a double shift.
import { C, t, line, dash, dot, axes, fin, same } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-demand-and-supply';

// Figure 1: a generic market (no numbers), excess supply above and shortage below equilibrium.
function gap() {
  const o = [];
  const x0 = 110, y0 = 520;
  o.push(axes(x0, y0, 700, 420, 'Quantity', 'Price'));
  // D falls from (170,170) to (700,470); S rises from (170,470) to (700,170); they cross at (435,320)
  const D = (y) => 170 + ((y - 170) * 530) / 300;
  const S = (y) => 170 + ((470 - y) * 530) / 300;
  same(D(320), 435, 'cross D'); same(S(320), 435, 'cross S');
  o.push(line(170, 170, 700, 470, C.tealDark, 4.5));
  o.push(line(170, 470, 700, 170, C.rust, 4.5));
  o.push(t(715, 482, 'D', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(715, 172, 'S', { size: 22, weight: 700, fill: C.rust }));
  // equilibrium
  o.push(dash(x0, 320, 435, 320) + dash(435, 320, 435, y0));
  o.push(dot(435, 320, C.mustard, 9));
  o.push(t(x0 - 14, 326, 'P', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(435, y0 + 26, 'Q', { size: 18, weight: 700, anchor: 'middle' }));
  // price above equilibrium
  const p1 = 220, p2 = 420;
  o.push(dash(x0, p1, D(p1), p1));
  o.push(line(D(p1), p1, S(p1), p1, C.ink, 5));
  o.push(t(x0 - 14, p1 + 6, 'P1', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(435, p1 - 16, 'Excess supply', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(S(p1) + 16, p1 + 6, 'Price above equilibrium', { size: 15 }));
  o.push(dot(D(p1), p1, '#ffffff', 6) + dot(S(p1), p1, '#ffffff', 6));
  // price below equilibrium
  o.push(dash(x0, p2, S(p2), p2));
  o.push(line(S(p2), p2, D(p2), p2, C.ink, 5));
  o.push(t(x0 - 14, p2 + 6, 'P2', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(418, p2 + 30, 'Shortage', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(D(p2) + 16, p2 - 10, 'Price below equilibrium', { size: 15 }));
  o.push(dot(D(p2), p2, '#ffffff', 6) + dot(S(p2), p2, '#ffffff', 6));
  return fin('Excess supply and shortage', [o.join('')], 590, [
    'Measure each gap horizontally between the curves at that price.',
    'Above equilibrium, quantity supplied exceeds quantity demanded.',
    'Below equilibrium, quantity demanded exceeds quantity supplied.',
  ]);
}

// Figure 2: the electric-bike market from the revision notes (double shift).
function double() {
  const o = [];
  const x0 = 110, y0 = 600;
  const X = (q) => x0 + q, Y = (p) => y0 - p * 15;
  o.push(axes(x0, y0, 660, 470, 'Quantity (bike hires a week)', 'Price (£)'));
  const D = (p) => 500 - 20 * p, D1 = (p) => 600 - 20 * p, S = (p) => 30 * p - 100, S1 = (p) => 30 * p - 50;
  // equilibria, recomputed
  const e0 = { p: (500 + 100) / 50 }, e1 = { p: (600 + 50) / 50 };
  same(e0.p, 12, 'p0'); same(D(e0.p), 260, 'q0'); same(S(e0.p), 260, 'q0s');
  same(e1.p, 13, 'p1'); same(D1(e1.p), 340, 'q1'); same(S1(e1.p), 340, 'q1s');
  const seg = (f, p0, p1, col, dsh) => `<line x1="${X(f(p0))}" y1="${Y(p0)}" x2="${X(f(p1))}" y2="${Y(p1)}" stroke="${col}" stroke-width="4.5" stroke-linecap="round"${dsh ? ' stroke-dasharray="14 8"' : ''}/>`;
  o.push(seg(D, 25, 0, C.tealDark));
  o.push(seg(D1, 30, 0, C.tealDark, true));
  o.push(seg(S, 100 / 30, 22, C.rust));
  o.push(seg(S1, 50 / 30, 21.5, C.rust, true));
  o.push(t(X(D(1)) - 22, Y(1) + 6, 'D', { size: 22, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(X(D1(1)) + 14, Y(1) + 6, 'D1', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(X(S(22)) + 14, Y(22) + 4, 'S', { size: 22, weight: 700, fill: C.rust }));
  o.push(t(X(S1(21.5)) + 14, Y(21.5) + 22, 'S1', { size: 22, weight: 700, fill: C.rust }));
  // guides: tick labels sit outside the axes
  [[12, 260], [13, 340]].forEach(([p, q]) => {
    o.push(dash(x0, Y(p), X(q), Y(p)) + dash(X(q), Y(p), X(q), y0));
    o.push(t(x0 - 12, Y(p) + 5, '£' + p, { size: 15, weight: 700, anchor: 'end' }));
    o.push(t(X(q), y0 + 22, String(q), { size: 15, weight: 700, anchor: 'middle' }));
    o.push(dot(X(q), Y(p), C.mustard, 8));
  });
  return fin('A double shift: weekly electric bike hire', [o.join('')], 660, [
    'D to D1: demand rises by 100 at every price.',
    'S to S1: supply rises by 50 at every price.',
    'Equilibrium moves from £12 and 260 to £13 and 340.',
    'Quantity was certain to rise; price rose because the demand shift was larger.',
  ]);
}

export const figures = [
  { name: '01-gap', after: '## Excesses and shortages: why they matter to a firm', svg: gap(),
    alt: 'Supply and demand diagram with price on the vertical axis and quantity on the horizontal axis. At a price above equilibrium, P1, a horizontal line between the demand and supply curves shows excess supply. At a price below equilibrium, P2, a horizontal line between the curves shows a shortage.',
    caption: 'Excess supply above the equilibrium price and a shortage below it, each measured horizontally between the curves.' },
  { name: '02-double-shift', after: '## Worked example 2: when both curves shift', svg: double(),
    alt: 'Supply and demand diagram for weekly electric bike hire. Demand shifts right from D to D1 and supply shifts right from S to S1. The equilibrium moves from 12 pounds and 260 hires to 13 pounds and 340 hires.',
    caption: 'Demand and supply both shifting right in the electric bike hire market: quantity rises for certain; price rises because the demand shift is larger.' },
];
