// Figures for IB DP Economics 1.2 How do economists approach the world?
// Numbers are the lesson's own: Velsa statements, restaurant spending 1,200 / 1,320 / 1,150 velsi,
// incomes 40,000 / 42,000 / 44,100 velsi, the +5%, +10% and about -12.9% changes, and the era table.
import { C, t, arrow, rect, card, wrap, finish } from './_ibdp-economics-helpers.mjs';

export const slug = 'ib-dp-economics-1-2';

// ---------- 1. Positive or normative ----------
function posNorm() {
  const o = [];
  o.push(card(50, 110, 395, 70, { fill: C.tealLight, edge: C.tealDark, title: 'Positive: can be tested', body: ['Checkable fact or testable prediction'], size: 15, tsize: 20, chars: 40 }));
  o.push(card(455, 110, 395, 70, { fill: '#f3d9c8', edge: C.rust, title: 'Normative: a value judgement', body: ['Says what ought to be'], size: 15, tsize: 20, chars: 40 }));
  const pos = ['Unemployment in Velsa was 6.1% last year.', 'If bus fares fall, more people will travel by bus.', 'The tax on sugary drinks takes a larger share of income from poor households than rich ones.'];
  const neg = ['Inequality in Velsa is too high.', 'The tax on sugary drinks is unfair to poor households.', 'Velsa’s government should keep inflation below 2%.'];
  const sig = ['Checkable fact', 'Testable prediction', 'Measurable claim', '“Too high” depends on values', '“Unfair” is a value judgement', '“Should” signals a value judgement'];
  [[pos, 50, C.tealDark, sig.slice(0, 3)], [neg, 455, C.rust, sig.slice(3)]].forEach(([arr, x, edge, sg]) => {
    arr.forEach((s, i) => {
      const y = 200 + i * 128;
      o.push(rect(x, y, 395, 114, '#ffffff', edge, 2.5, 12));
      wrap('“' + s + '”', 44).forEach((l, j) => o.push(t(x + 18, y + 30 + j * 22, l, { size: 16 })));
      o.push(t(x + 18, y + 102, 'Signal: ' + sg[i], { size: 14, weight: 700, fill: edge }));
    });
  });
  return finish('Positive or normative?', o, 585, [
    'A positive statement can be false: it is still positive if data could test it.',
    'A statement with numbers can be normative: “should” signals a value judgement.',
    'The sugary drinks tax gives both types: one issue, two kinds of statement.',
  ]);
}

// ---------- 2. Method chain ----------
function chain() {
  const o = [];
  const bx = (x, y, w, h, title, body, fill, edge) => card(x, y, w, h, { fill, edge, title, body, size: 15, tsize: 18, chars: 26 });
  o.push(bx(50, 110, 230, 110, 'Assumptions and logic', 'Simplify, then reason', C.tealLight, C.tealDark));
  o.push(bx(335, 110, 230, 110, 'Hypothesis', 'A testable statement of a relationship', C.cream, C.olive));
  o.push(bx(620, 110, 230, 110, 'Model', 'Isolates the key relationships', C.tealLight, C.tealDark));
  o.push(arrow(282, 165, 330, 165, { color: C.tealDark, marker: 'ahT' }), arrow(567, 165, 615, 165, { color: C.tealDark, marker: 'ahT' }));
  o.push(bx(260, 290, 380, 110, 'Test against empirical evidence', 'Ceteris paribus: hold other things equal', '#dfe9f6', C.blue));
  o.push(arrow(735, 222, 560, 288, { color: C.blue }));
  o.push(bx(50, 470, 330, 100, 'Supported for now', 'Kept while evidence does not contradict it', C.tealLight, C.tealDark));
  o.push(bx(520, 470, 330, 100, 'Refuted', 'Evidence contradicts it: reject or revise', '#f3d9c8', C.rust));
  o.push(arrow(330, 402, 215, 466, { color: C.tealDark, marker: 'ahT' }), arrow(570, 402, 685, 466, { color: C.rust, marker: 'ahR' }));
  return finish('How economists test an idea', o, 610, [
    'Economics cannot easily run controlled experiments on whole economies.',
    'Many variables change at once, so ceteris paribus rarely holds in real data.',
    'Conclusions are therefore provisional and conditional.',
  ]);
}

// ---------- 3. Testing the restaurant hypothesis ----------
function restaurants() {
  const o = [];
  const x0 = 120, y0 = 540, sc = 0.2;
  o.push(t(450, 96, 'Hypothesis: a rise in household income, ceteris paribus, raises spending on restaurant meals', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + 660}" y2="${y0}" stroke="${C.ink}" stroke-width="3"/>`);
  const data = [[1200, '40,000', C.teal, C.tealDark], [1320, '42,000', C.teal, C.tealDark], [1150, '44,100', '#f3d9c8', C.rust]];
  data.forEach(([v, inc, fill, edge], i) => {
    const x = x0 + 60 + i * 210, h = v * sc;
    o.push(rect(x, y0 - h, 120, h, fill, edge, 3));
    o.push(t(x + 60, y0 - h - 12, v.toLocaleString('en-GB'), { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(x + 60, y0 + 28, `Year ${i + 1}`, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + 60, y0 + 52, `Income ${inc}`, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 126, 'Restaurant spending per household (velsi)', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(card(x0 + 55, 145, 300, 86, { fill: C.tealLight, edge: C.tealDark, title: 'Year 1 to 2: supports', body: ['Income +5%, spending +10%'], size: 15, tsize: 17 }));
  o.push(card(x0 + 400, 145, 300, 86, { fill: '#f3d9c8', edge: C.rust, title: 'Year 2 to 3: seems to refute', body: ['Income +5%, spending about -12.9%'], size: 15, tsize: 17 }));
  return finish('Testing a hypothesis: restaurant spending in Velsa', o, 620, [
    'Before refuting it, check whether ceteris paribus held.',
    'Suppose a health scare closed many restaurants in year 3: other things were not equal.',
    'The fall then says nothing clear about income; look for more data, such as regions without closures.',
  ]);
}

// ---------- 4. Economic thought, era by era ----------
function eras() {
  const o = [];
  const rows = [
    ['18th century', 'Adam Smith, The Wealth of Nations (1776): self-interest in competitive markets, “invisible hand”. Policy: laissez faire.', C.tealLight, C.tealDark],
    ['19th century', 'Say’s law (Jean-Baptiste Say). Marginal analysis in the 1870s (Jevons, Menger, Walras); Marshall’s Principles (1890). Marx’s critique of capitalism.', C.cream, C.olive],
    ['20th century', 'Keynes, The General Theory (1936): demand can be too low for long periods. Friedman and Lucas: economy tends to potential output.', '#dfe9f6', C.blue],
    ['21st century', 'Behavioural economics (Kahneman, Tversky, Thaler). Circular economy; Raworth’s “doughnut”.', '#f3d9c8', C.rust],
  ];
  rows.forEach(([era, txt, fill, edge], i) => {
    const y = 110 + i * 118;
    o.push(rect(50, y, 190, 100, edge, edge, 2.5, 14));
    o.push(t(145, y + 58, era, { size: 21, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(rect(250, y, 600, 100, fill, edge, 3, 14));
    wrap(txt, 62).forEach((l, j) => o.push(t(270, y + 32 + j * 24, l, { size: 17 })));
  });
  return finish('Economic thought, era by era', o, 600, [
    'Learn each idea with one link to the course.',
    'Smith: market efficiency. Keynes: Keynesian AS curve. Friedman and Lucas: vertical LRAS.',
    'Names alone earn little: give the idea and why it matters.',
  ]);
}

export const figures = [
  { name: '01-positive-or-normative', after: '## Positive and normative economics: the hard cases', svg: posNorm(),
    alt: 'Two columns. Positive statements, which can be tested: unemployment in Velsa was 6.1% last year; if bus fares fall more people will travel by bus; the sugary drinks tax takes a larger share of income from poor households than rich ones. Normative statements, which contain a value judgement: inequality in Velsa is too high; the sugary drinks tax is unfair to poor households; Velsa’s government should keep inflation below 2%.',
    caption: 'Positive statements can be tested against evidence; normative statements contain a value judgement.' },
  { name: '02-method-chain', after: '## Models, assumptions and ceteris paribus', svg: chain(),
    alt: 'Flow diagram. Assumptions and logic lead to a hypothesis and then a model. The model is tested against empirical evidence with ceteris paribus. The result is either supported for now, or refuted and so rejected or revised.',
    caption: 'From assumptions to a tested hypothesis: supported for now, or refuted and revised.' },
  { name: '03-restaurant-hypothesis-test', after: '## Testing a hypothesis: a worked example', svg: restaurants(),
    alt: 'Bar chart of restaurant spending per household in Velsa: 1,200 velsi in year 1, 1,320 in year 2 and 1,150 in year 3, with incomes of 40,000, 42,000 and 44,100 velsi. From year 1 to 2 income rises 5% and spending 10%, supporting the hypothesis. From year 2 to 3 income rises 5% but spending falls about 12.9%, which may reflect other things changing.',
    caption: 'Year 3 seems to contradict the hypothesis, but ceteris paribus may not have held.' },
  { name: '04-economic-thought-eras', after: '## Economic thought, era by era', svg: eras(),
    alt: 'Four stacked boxes for four eras. 18th century: Adam Smith and laissez faire. 19th century: Say’s law, marginal analysis and Marx’s critique. 20th century: Keynes, then Friedman and Lucas. 21st century: behavioural economics, the circular economy and the doughnut.',
    caption: 'Economic ideas by era, each with a link to the course.' },
];
