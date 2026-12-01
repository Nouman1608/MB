// Figures for Edexcel International GCSE Economics (4EC1) 1.1.1, The economic problem.
// Numbers are the lesson's own: Country R cars and wheat (V 0/50, W 5/45, X 10/36, Y 15/22, Z 20/0); farmer profits 12 000, 15 000, 7 500.
import { C, t, arrow, rect, line, dash, dot, para, midpara, card, finish, fmt, PAL } from '../edexcel-igcse-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-the-economic-problem';

// Smooth path through points (Catmull-Rom to cubic Bezier).
function smooth(pts) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}
const curve = (d, col, w = 4, dashed = false) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dashed ? ' stroke-dasharray="9 7"' : ''}/>`;

// ---------- 1. Scarcity as a chain ----------
function chain() {
  const o = [];
  const steps = [
    ['1. Wants are unlimited', 'Once one want is met, another appears', PAL.gold],
    ['2. Resources are finite', 'A limited amount of land, labour, capital and enterprise', PAL.blue],
    ['3. Not every want can be satisfied', 'This gap is scarcity', PAL.rust],
    ['4. Choices must be made', 'Which wants to meet and which to leave unmet', PAL.teal],
  ];
  steps.forEach(([h, d, pal], i) => {
    const x = 50 + i * 205;
    o.push(rect(x, 120, 185, 230, pal[0], pal[1], 3.5, 14));
    o.push(midpara(x + 92, 178, h, 160, { size: 19, weight: 700, fill: pal[1] }).svg);
    o.push(para(x + 92, 250, d, 160, { size: 16 }).svg);
    if (i < 3) o.push(arrow(x + 187, 235, x + 203, 235, { w: 3 }));
  });
  o.push(rect(50, 372, 800, 70, '#ffffff', C.panelEdge, 2.5, 12));
  o.push(t(70, 402, 'It applies to time as well as goods:', { size: 17, weight: 700 }));
  o.push(t(70, 428, 'a student with three free hours on Saturday must choose between study, sport, a part-time job and rest.', { size: 15 }));
  return finish('Scarcity as a chain', o.join(''), 470, [
    'The specification’s wording is itself a chain: follow it in exam answers.',
    'The idea that choices are forced is what links scarcity to opportunity cost.',
    ['Scarcity is about unlimited wants and finite resources, not poverty or a lack of money.', { fill: C.rust }],
  ]);
}

// ---------- 2. Country R PPF ----------
function ppf() {
  const o = [];
  const x0 = 110, y0 = 450;
  const X = (c) => x0 + c * 30, Y = (w) => y0 - w * 6;
  o.push(axes(x0, y0, 720, 360, 'Cars (thousands a year)', 'Wheat (thousands of units a year)'));
  [0, 5, 10, 15, 20].forEach((c) => { o.push(line(X(c), y0, X(c), y0 + 6, C.ink, 2)); o.push(t(X(c), y0 + 24, String(c), { size: 14, anchor: 'middle' })); });
  [10, 20, 30, 40, 50].forEach((w) => { o.push(line(x0 - 6, Y(w), x0, Y(w), C.ink, 2)); o.push(t(x0 - 12, Y(w) + 5, String(w), { size: 14, anchor: 'end' })); });
  const P = [['V', 0, 50], ['W', 5, 45], ['X', 10, 36], ['Y', 15, 22], ['Z', 20, 0]];
  o.push(curve(smooth(P.map(([, c, w]) => [X(c), Y(w)])), C.tealDark, 4.5));
  o.push(t(X(17.5) + 20, Y(14) - 6, 'PPF', { size: 20, weight: 700, fill: C.tealDark }));
  P.forEach(([n, c, w]) => {
    o.push(dot(X(c), Y(w), C.mustard, 8));
    o.push(t(X(c) + (n === 'V' ? 16 : 14), Y(w) - 12, n, { size: 17, weight: 700 }));
  });
  // inside and outside points
  o.push(dot(X(10), Y(30), '#ffffff', 8));
  o.push(t(X(10) - 14, Y(30) + 24, 'inside: 10 cars, 30 wheat', { size: 15, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(t(X(10) - 14, Y(30) + 42, 'unemployed resources', { size: 14, fill: C.olive, anchor: 'end' }));
  o.push(dot(X(15), Y(30), C.rust, 8));
  o.push(t(X(15) + 16, Y(30) - 8, 'outside: 15 cars, 30 wheat', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(X(15) + 16, Y(30) + 10, 'unobtainable', { size: 14, fill: C.rust }));
  return finish('Reading the PPF: Country R', o.join(''), 500, [
    'Study guide example. X to Y gains 5 thousand cars and loses 36 − 22 = 14 thousand wheat.',
    'Each thousand cars costs 14 ÷ 5 = 2.8 thousand wheat; between V and W it was only 1.0.',
    ['The rising opportunity cost explains the bowed shape. Points V to Z use all resources.', { fill: C.tealDark }],
  ]);
}

// ---------- 3. Shifts in the PPF and their causes ----------
function shifts() {
  const o = [];
  const x0 = 90, y0 = 430;
  o.push(axes(x0, y0, 400, 330, 'Good A', 'Good B'));
  const arc = (s) => `M${x0},${y0 - 170 * s} Q${x0 + 190 * s},${y0 - 180 * s} ${x0 + 190 * s},${y0}`;
  o.push(curve(arc(1.35), C.tealDark, 4, true));
  o.push(curve(arc(1), C.ink, 4.5));
  o.push(curve(arc(0.65), C.rust, 4, true));
  o.push(t(x0 + 190 * 1.35 + 6, y0 - 24, 'PPF2', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 190 + 6, y0 - 24, 'PPF1', { size: 17, weight: 700 }));
  o.push(t(x0 + 190 * 0.65 + 6, y0 - 24, 'PPF3', { size: 17, weight: 700, fill: C.rust }));
  o.push(arrow(x0 + 160, y0 - 150, x0 + 215, y0 - 205, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(x0 + 100, y0 - 100, x0 + 62, y0 - 62, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(rect(520, 120, 330, 160, PAL.teal[0], PAL.teal[1], 3, 12));
  o.push(t(540, 150, 'Positive growth: outward shift', { size: 16, weight: 700, fill: C.tealDark }));
  ['Investment in capital goods', 'Education and training', 'New technology', 'Discovery of natural resources', 'Immigration of workers'].forEach((s, i) => o.push(t(540, 178 + i * 22, `• ${s}`, { size: 15 })));
  o.push(rect(520, 296, 330, 130, PAL.rust[0], PAL.rust[1], 3, 12));
  o.push(t(540, 326, 'Negative growth: inward shift', { size: 16, weight: 700, fill: C.rust }));
  ['Natural disasters or war', 'Emigration of skilled workers', 'Depletion of resources'].forEach((s, i) => o.push(t(540, 354 + i * 22, `• ${s}`, { size: 15 })));
  return finish('Growth and decline shift the whole PPF', o.join(''), 500, [
    'Positive growth shifts the whole curve outwards (PPF2); negative growth inwards (PPF3).',
    'Moving from inside the curve to the curve is not growth: it uses unemployed resources.',
    ['Investing in capital goods now costs consumer goods today but can shift the PPF outwards later.', { fill: C.tealDark }],
  ]);
}

// ---------- 4. A producer's choice ----------
function farmer() {
  const o = [];
  const x0 = 60, sc = 0.032;
  o.push(t(450, 108, 'A farmer has 50 hectares: profit from each use', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const bars = [['Maize: 50 × 240', 12000, PAL.gold, 'the gain from planting maize'], ['Beans: 50 × 300', 15000, PAL.teal, 'next best alternative: the opportunity cost'], ['Grazing: 50 × 150', 7500, PAL.blue, '']];
  bars.forEach(([n, v, pal, tag], i) => {
    const y = 150 + i * 100;
    o.push(t(x0, y, n, { size: 17, weight: 700 }));
    o.push(rect(x0, y + 10, v * sc, 50, pal[0], pal[1], 3, 4));
    o.push(t(x0 + 12, y + 44, fmt(v), { size: 22, weight: 700, fill: pal[1] }));
    if (tag) o.push(t(x0 + v * sc + 14, y + 42, tag, { size: 15, weight: 700, fill: pal[1] }));
  });
  return finish('Opportunity cost for a producer', o.join(''), 440, [
    'Study guide example. If the farmer plants maize, the opportunity cost is the beans (15 000).',
    'It is the next best alternative only, not beans plus grazing.',
    ['The opportunity cost (15 000) is larger than the gain from maize (12 000).', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-scarcity-chain', after: '## Scarcity as a chain (point a)', svg: chain(),
    alt: 'A four step chain. Wants are unlimited. Resources are finite. So not every want can be satisfied, which is scarcity. So choices must be made about which wants to meet and which to leave unmet.',
    caption: 'Scarcity leads to choice, and choice leads to opportunity cost.' },
  { name: '02-ppf-country-r', after: '## Reading the PPF (point d)', svg: ppf(),
    alt: 'Production possibility frontier for Country R with cars on the horizontal axis and wheat on the vertical axis, both in thousands. Points V, W, X, Y and Z on the curve are at 0 cars and 50 wheat, 5 and 45, 10 and 36, 15 and 22, and 20 and 0. A point at 10 cars and 30 wheat is inside the curve, showing unemployed resources. A point at 15 cars and 30 wheat is outside the curve and unobtainable.',
    caption: 'Inside the PPF: unemployed resources. Outside: unobtainable.' },
  { name: '03-ppf-shifts', after: '## Causes of positive or negative growth (point e)', svg: shifts(),
    alt: 'A production possibility curve PPF1 with a dashed outer curve PPF2 for positive growth and a dashed inner curve PPF3 for negative growth. Positive causes: investment in capital goods, education and training, new technology, discovery of natural resources and immigration of workers. Negative causes: natural disasters or war, emigration of skilled workers and depletion of resources.',
    caption: 'Positive growth shifts the PPF outwards; negative growth shifts it inwards.' },
  { name: '04-farmer-opportunity-cost', after: "### Worked example: a producer's choice", svg: farmer(),
    alt: 'Bars showing the profit from 50 hectares: maize 12 000, beans 15 000 and grazing 7 500. Planting maize has an opportunity cost of the next best alternative, the beans worth 15 000.',
    caption: 'The opportunity cost of maize is the beans, the next best alternative.' },
];
