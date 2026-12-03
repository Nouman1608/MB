// Figures for Edexcel International GCSE Economics (4EC1) 1.2.6, Government intervention.
// Numbers are the lesson's own: bottle tax 0.40 (price 1.00 to 1.30, 50 million to 42 million);
// care workers wage schedule 9 to 12 (demanded 8 000 to 6 500, supplied 6 000 to 10 500).
import { C, t, arrow, rect, line, dash, dot, para, midpara, card, finish, PAL } from '../edexcel-igcse-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-government-intervention';

// ---------- 1. Choosing between policies ----------
function choose() {
  const o = [];
  const rows = [
    ['Extremely dangerous substance', 'Regulation (ban)', 'Certain result; no level of use is acceptable', PAL.rust],
    ['Many small sources, such as single-use packaging', 'Taxation', 'Easy to collect at the point of sale; changes behaviour widely', PAL.gold],
    ['A good with external benefits, such as vaccination', 'Subsidy', 'Lowers the price and raises uptake', PAL.teal],
    ['A few large emitters', 'Pollution permits', 'Total cap is certain; cuts happen where cheapest', PAL.blue],
    ['Illegal one-off dumping', 'Fines', 'Punishes rule-breaking', PAL.rust],
  ];
  o.push(t(50, 112, 'Situation', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(425, 112, 'Policy often suited', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(620, 112, 'Reason', { size: 16, weight: 700, fill: C.muted }));
  rows.forEach(([s, p, r, pal], i) => {
    const y = 126 + i * 96;
    o.push(rect(50, y, 320, 80, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(midpara(210, y + 40, s, 290, { size: 16 }).svg);
    o.push(arrow(374, y + 40, 416, y + 40, { w: 3 }));
    o.push(rect(420, y, 180, 80, pal[0], pal[1], 3.5, 12));
    o.push(midpara(510, y + 40, p, 150, { size: 18, weight: 700, fill: pal[1] }).svg);
    o.push(midpara(735, y + 40, r, 230, { size: 15 }).svg);
  });
  return finish('Choosing between policies for externalities', o.join(''), 626, [
    'External costs are over-produced; external benefits are under-consumed.',
    'Each policy tries to move output towards the level best for society.',
    ['Do not use a subsidy for a good with external costs, or a tax to encourage vaccinations.', { fill: C.rust }],
  ]);
}

// ---------- 2. Minimum wage on the labour market diagram ----------
function wage() {
  const o = [];
  const x0 = 120, y0 = 470;
  const X = (q) => x0 + q * 0.045, Y = (w) => y0 - (w - 8) * 60;
  o.push(axes(x0, y0, 560, 350, 'Quantity of labour (employment)', 'Wage per hour'));
  [9, 10, 11, 12].forEach((w) => {
    o.push(line(x0 - 6, Y(w), x0, Y(w), C.ink, 2));
    o.push(t(x0 - 12, Y(w) + 6, String(w), { size: 16, anchor: 'end' }));
  });
  // curves
  o.push(line(X(8250), Y(8.5), X(6250), Y(12.5), C.blue, 4));
  o.push(t(X(6250) - 4, Y(12.5) - 12, 'D', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(line(X(5250), Y(8.5), X(11250), Y(12.5), C.tealDark, 4));
  o.push(t(X(11250) + 8, Y(12.5) + 6, 'S', { size: 20, weight: 700, fill: C.tealDark }));
  // equilibrium
  o.push(dash(x0, Y(10), X(7500), Y(10)));
  o.push(dash(X(7500), Y(10), X(7500), y0));
  o.push(dot(X(7500), Y(10), C.mustard));
  // minimum wage 11
  o.push(line(x0, Y(11), X(9000) + 30, Y(11), C.rust, 3.5));
  o.push(dot(X(7000), Y(11), '#ffffff', 6));
  o.push(dot(X(9000), Y(11), '#ffffff', 6));
  o.push(dash(X(7000), Y(11), X(7000), y0, C.rust));
  o.push(dash(X(9000), Y(11), X(9000), y0, C.rust));
  // minimum wage 12
  o.push(line(x0, Y(12), X(10500) + 30, Y(12), C.olive, 3.5));
  o.push(dot(X(6500), Y(12), '#ffffff', 6));
  o.push(dot(X(10500), Y(12), '#ffffff', 6));
  // annotations
  o.push(t(655, Y(12) - 40, 'Minimum wage raised to 12', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(655, Y(12) - 20, 'Qd 6 500, Qs 10 500', { size: 15, fill: C.olive }));
  o.push(t(655, Y(12) + 2, 'surplus 4 000', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(655, Y(11) - 18, 'Minimum wage of 11', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(655, Y(11) + 2, 'Qd 7 000, Qs 9 000', { size: 15, fill: C.rust }));
  o.push(t(655, Y(11) + 22, 'surplus 2 000', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(655, Y(10) + 30, 'Equilibrium: wage 10,', { size: 15, weight: 700 }));
  o.push(t(655, Y(10) + 50, 'employment 7 500', { size: 15, weight: 700 }));
  return finish('Introducing and increasing a minimum wage', o.join(''), 540, [
    'Study guide example: care workers in Region P.',
    'Above equilibrium, employment falls from 7 500 to 7 000 and a surplus appears.',
    ['Raised to 12, the surplus of labour widens. A minimum wage below equilibrium has no effect.', { fill: C.tealDark }],
  ]);
}

// ---------- 3. A tax on single-use bottles ----------
function tax() {
  const o = [];
  const y0 = 440, sc = 200;
  o.push(line(80, y0, 640, y0, C.ink, 3));
  // before
  o.push(rect(130, y0 - sc * 1.0, 150, sc * 1.0, PAL.teal[0], PAL.teal[1], 3, 4));
  o.push(t(205, y0 - sc * 0.5 + 8, '1.00', { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(205, y0 + 30, 'Before the tax', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(205, y0 + 54, '50 million sold', { size: 17, anchor: 'middle', fill: C.muted }));
  // after
  o.push(rect(400, y0 - sc * 0.9, 150, sc * 0.9, PAL.teal[0], PAL.teal[1], 3, 4));
  o.push(t(475, y0 - sc * 0.45 + 8, 'sellers keep 0.90', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(400, y0 - sc * 1.3, 150, sc * 0.4, PAL.rust[0], PAL.rust[1], 3, 4));
  o.push(t(475, y0 - sc * 1.1 + 6, 'tax 0.40', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(475, y0 + 30, 'After the tax: price 1.30', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(475, y0 + 54, '42 million sold', { size: 17, anchor: 'middle', fill: C.muted }));
  // guides
  o.push(dash(280, y0 - sc * 1.0, 400, y0 - sc * 1.0, C.ink, 2));
  o.push(t(340, y0 - sc * 1.0 - 8, 'old price 1.00', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(600, y0 - sc * 1.15, 'Buyers pay 0.30 more', { size: 16, weight: 700, fill: C.ink }));
  o.push(t(600, y0 - sc * 0.5 - 20, 'Sellers keep 0.90,', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(600, y0 - sc * 0.5, 'so they bear 0.10', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(450, 108, 'Price of one single-use plastic bottle', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  return finish('An indirect tax on a good with external costs', o.join(''), 520, [
    'Study guide example: a tax of 0.40 on each bottle.',
    'Fall in sales = (42 − 50) ÷ 50 × 100 = −16%. Tax revenue = 0.40 × 42 million = 16.8 million.',
    ['The tax raises firms’ costs, so supply falls, the price rises and less is bought.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-choosing-policies', after: '### Choosing between policies', svg: choose(),
    alt: 'Five situations matched to the policy often suited. An extremely dangerous substance suits regulation or a ban. Many small sources such as single-use packaging suit taxation. A good with external benefits such as vaccination suits a subsidy. A few large emitters suit pollution permits. Illegal one-off dumping suits fines.',
    caption: 'Match the policy to the situation, and give the reason.' },
  { name: '02-minimum-wage-diagram', after: '### Diagrams', svg: wage(),
    alt: 'Labour market diagram for care workers with wage per hour on the vertical axis and quantity of labour on the horizontal axis. Demand slopes down and supply slopes up, meeting at a wage of 10 and employment of 7 500. A minimum wage of 11 gives 7 000 demanded and 9 000 supplied, a surplus of 2 000. Raised to 12, 6 500 are demanded and 10 500 supplied, a surplus of 4 000.',
    caption: 'A minimum wage above equilibrium creates a surplus of labour; raising it widens the surplus.' },
  { name: '03-bottle-tax', after: '### Taxation', svg: tax(),
    alt: 'Price of a single-use plastic bottle before and after a tax of 0.40. Before the tax the price is 1.00 and 50 million are sold. After the tax the price is 1.30, made up of 0.90 kept by sellers and 0.40 tax, and 42 million are sold. Buyers pay 0.30 more and sellers bear 0.10.',
    caption: 'Buyers and sellers share the burden of the tax.' },
];
