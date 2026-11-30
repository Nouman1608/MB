// Figures for OxfordAQA International GCSE Economics 9214, Economic Foundations (3.1.1).
// Numbers are the lesson's own: Rahel's field (vegetables 3,500; campsite 2,200; rent 2,800).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-economics-9214-economic-foundations';
const W = 900;

// ---------- 1. Interactions between the main economic groups ----------
function groups() {
  const o = [];
  const box = (x, y, w, h, label, fill, edge) => o.push(rect(x, y, w, h, fill, edge, 3.5, 16), t(x + w / 2, y + h / 2 + 8, label, { size: 24, weight: 700, anchor: 'middle' }));
  box(60, 110, 220, 100, 'Producers', C.cream, C.olive);
  box(620, 110, 220, 100, 'Consumers', C.tealLight, C.tealDark);
  box(340, 330, 220, 90, 'Government', '#dfe9f6', C.blue);
  // consumers <-> producers
  o.push(arrow(615, 150, 285, 150, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(450, 138, 'spending, labour', { size: 15, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(arrow(285, 188, 615, 188, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(t(450, 212, 'goods and services; wages, rent,', { size: 14, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(450, 230, 'interest and profit', { size: 14, weight: 700, fill: C.olive, anchor: 'middle' }));
  // producers <-> government
  o.push(arrow(150, 215, 335, 348, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(240, 300, 'taxes', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(arrow(385, 328, 215, 215, { color: C.blue, w: 3 }));
  o.push(t(316, 262, 'spending, rules', { size: 14, weight: 700, fill: C.blue }));
  // consumers <-> government
  o.push(arrow(750, 215, 565, 348, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(660, 300, 'taxes', { size: 15, weight: 700, fill: C.rust }));
  o.push(arrow(515, 328, 685, 215, { color: C.blue, w: 3 }));
  o.push(t(588, 258, 'public services,', { size: 14, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(588, 276, 'benefits, pensions', { size: 14, weight: 700, fill: C.blue, anchor: 'end' }));
  const n = note(60, 460, 780, [
    'Learn the flows in both directions between the three main economic groups.',
    ['Follow one change through all three: a cut in income tax leaves consumers with more to spend,', { fill: C.tealDark }],
    ['producers sell and hire more, and the government gains other tax but may borrow or cut spending.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 460 + n.height + 40, 'How consumers, producers and government interact', o.join('\n'));
}

// ---------- 2. The four factors of production and their rewards ----------
function factors() {
  const o = [];
  const cards = [
    ['Land', 'natural resources', 'a lake used to farm fish', 'Rent', C.tealLight, C.tealDark],
    ['Labour', 'human effort', 'a chef employed in a restaurant', 'Wages', C.cream, C.olive],
    ['Capital', 'man-made aids to production', 'a delivery van; accounting software', 'Interest', '#dfe9f6', C.blue],
    ['Enterprise', 'organises the others, bears the risk', 'an owner opening a second branch', 'Profit', '#f3d9c8', C.rust],
  ];
  cards.forEach(([name, what, ex, reward, fill, edge], i) => {
    const x = 50 + (i % 2) * 410, y = 110 + Math.floor(i / 2) * 190;
    o.push(rect(x, y, 390, 170, fill, edge, 3.5, 16));
    o.push(t(x + 24, y + 46, name, { size: 26, weight: 700 }));
    o.push(t(x + 24, y + 80, what, { size: 17, weight: 700, fill: C.muted }));
    o.push(t(x + 24, y + 108, `e.g. ${ex}`, { size: 16 }));
    o.push(rect(x + 24, y + 124, 150, 34, '#ffffff', edge, 2.5, 17));
    o.push(t(x + 99, y + 148, `reward: ${reward}`, { size: 16, weight: 700, anchor: 'middle', fill: edge }));
  });
  const n = note(50, 500, 800, [
    'An economic resource is limited in supply and has alternative uses.',
    ['Money saved in a bank is not a factor: it is a means of paying for resources.', { fill: C.rust }],
    'A self-employed plumber supplies labour (wages) and enterprise (profit).',
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'The four factors of production and their rewards', o.join('\n'));
}

// ---------- 3. Opportunity cost: Rahel's field ----------
function opportunity() {
  const o = [];
  const sc = 0.085, x0 = 300;
  const rows = [['Grow vegetables', '9,000 − 5,500', 3500, C.teal, C.tealDark, 'best: net benefit 3,500'], ['Summer campsite', '12,000 − 9,800', 2200, C.sand, C.olive, ''], ['Rent to a neighbour', '2,800 − 0', 2800, '#f3d9c8', C.rust, 'next best: 2,800']];
  o.push(t(60, 110, 'Net benefit of each use of one field (revenue − costs)', { size: 19, weight: 700 }));
  rows.forEach(([name, calc, v, fill, edge, tag], i) => {
    const y = 140 + i * 90, w = v * sc;
    o.push(t(60, y + 24, name, { size: 19, weight: 700 }));
    o.push(t(60, y + 46, calc, { size: 15, fill: C.muted }));
    o.push(rect(x0, y, w, 56, fill, edge, 3, 8));
    o.push(t(tag ? x0 + w + 14 : x0 + 14, y + 36, v.toLocaleString('en-GB'), { size: 22, weight: 700, fill: edge }));
    if (tag) o.push(t(x0 + 12, y + 36, tag, { size: 16, weight: 700, fill: C.ink }));
  });
  o.push(dash(x0 + 2800 * sc, 128, x0 + 2800 * sc, 392, C.rust, 2.5));
  o.push(t(x0 + 2800 * sc + 8, 126, 'opportunity cost of growing vegetables = 2,800', { size: 15, weight: 700, fill: C.rust }));
  const n = note(60, 420, 780, [
    'Opportunity cost is the single next best alternative, measured in what is given up.',
    'The campsite has the highest revenue but not the highest net benefit: subtract costs first.',
    ['Evaluate: vegetables depend on weather and prices, rent is fixed, so a cautious farmer may rent.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'Opportunity cost: weighing up Rahel’s options', o.join('\n'));
}

export const figures = [
  { name: '01-economic-groups', after: '## The main economic groups and their interactions', svg: groups(),
    alt: 'Diagram of consumers, producers and government. Consumers send spending and labour to producers, who send goods and services and income back. Producers and consumers pay taxes to the government. The government provides spending and rules to producers and public services, benefits and pensions to consumers.',
    caption: 'Money, goods, taxes and services flow in both directions between the three groups.' },
  { name: '02-factors-of-production', after: '## 3.1.1.2 The nature of an economic resource', svg: factors(),
    alt: 'Four cards for the factors of production with an example and reward each: land earns rent, labour earns wages, capital earns interest and enterprise earns profit. Money saved in a bank is not a factor of production.',
    caption: 'Land, labour, capital and enterprise earn rent, wages, interest and profit.' },
  { name: '03-opportunity-cost-field', after: '### Worked example 3: a producer weighs up its options', svg: opportunity(),
    alt: 'Bar chart of the net benefit of three uses of one field: growing vegetables 3,500, running a summer campsite 2,200 and renting the field 2,800. Vegetables are best, and the opportunity cost of growing them is the next best alternative, renting, at 2,800.',
    caption: 'The opportunity cost of the best option is the next best alternative: 2,800.' },
];
