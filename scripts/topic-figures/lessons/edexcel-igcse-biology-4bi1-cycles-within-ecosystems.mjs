// Figures for Edexcel IGCSE Biology 4BI1, Cycles within ecosystems (4.10, 4.11B). Numbers are the lesson's own:
// carbon budget 900 in, 380 respired, 520 net (57.8%); air about 0.04% carbon dioxide and about 78% nitrogen.
import { C, svg, t, arrow } from '../style.mjs';
import { dash, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-igcse-biology-4bi1-cycles-within-ecosystems';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
// Node box: bold head and optional sub text, centred.
function node(x, y, w, h, head, sub, fill, edge, n = 24) {
  const b = sub ? wrap(sub, n) : [];
  const total = 22 + b.length * 18;
  const top = y + (h - total) / 2 + 16;
  return rect(x, y, w, h, fill, edge, 3.5, 14) + t(x + w / 2, top, head, { size: 18, weight: 700, anchor: 'middle', fill: edge }) +
    lines(x + w / 2, top + 24, b, { size: 14, anchor: 'middle' }, 18);
}

// ---------- 1. Carbon cycle ----------
function carbon() {
  const o = [];
  o.push(node(40, 100, 820, 64, 'Carbon dioxide in the air', 'about 0.04% of the air', C.tealLight, C.tealDark, 60));
  o.push(node(40, 250, 190, 90, 'Plants and algae', 'glucose, starch, cellulose', C.cream, C.olive, 22));
  o.push(node(290, 250, 190, 90, 'Animals', 'carbon passes along the food chain', '#dfe9f6', C.blue, 22));
  o.push(node(520, 250, 220, 90, 'Fossil fuels and wood', 'remains of dead organisms', '#efe3d6', C.rust, 22));
  o.push(node(40, 430, 820, 70, 'Decomposers (bacteria and fungi)', 'feed on dead organisms and waste, and respire', '#e7ecd6', C.tealDark, 70));
  // air <-> plants
  o.push(arrow(60, 168, 60, 246, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(t(68, 212, 'photosynthesis', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(arrow(190, 246, 190, 168, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(198, 212, 'respiration', { size: 14, weight: 700, fill: C.rust }));
  // animals respiration
  o.push(arrow(385, 246, 385, 168, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(393, 212, 'respiration', { size: 14, weight: 700, fill: C.rust }));
  // combustion
  o.push(arrow(640, 246, 640, 168, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(648, 212, 'combustion', { size: 14, weight: 700, fill: C.rust }));
  // decomposers respiration (right side)
  o.push(arrow(830, 426, 830, 168, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(822, 362, 'respiration', { size: 14, weight: 700, fill: C.rust, anchor: 'end' }));
  // feeding
  o.push(arrow(233, 295, 287, 295, { w: 3 }));
  o.push(t(260, 285, 'eaten', { size: 13, weight: 700, anchor: 'middle' }));
  // death and waste
  o.push(arrow(135, 344, 135, 426, { w: 3 }));
  o.push(arrow(385, 344, 385, 426, { w: 3 }));
  o.push(t(143, 388, 'death and waste', { size: 14, weight: 700 }));
  o.push(t(393, 388, 'death and waste', { size: 14, weight: 700 }));
  // fossil formation
  o.push(arrow(600, 426, 600, 344, { color: C.olive, marker: 'ahO', w: 3, dash: '8 6' }));
  o.push(t(608, 394, 'millions of years', { size: 14, weight: 700, fill: C.olive }));
  const n = note(40, 530, 820, [
    'Photosynthesis removes carbon dioxide; respiration, decomposition and combustion add it.',
    'Over a long time the two sides roughly balance, so the percentage in the air stays fairly constant.',
    ['Burning fossil fuels at a high rate adds carbon dioxide faster than it is removed.', { fill: C.tealDark }],
  ]);
  return svg(W, 530 + n.height + 40, 'The carbon cycle', o.join('\n') + n.svg);
}

// ---------- 2. Carbon budget ----------
function budget() {
  const o = [];
  const x0 = 90, k = 0.8; // px per unit
  const y = 190;
  o.push(t(450, 106, 'Woodland plants in one year: carbon units', { size: 19, weight: 700, anchor: 'middle' }));
  // bracket for 900
  o.push(`<line x1="${x0}" y1="${y - 26}" x2="${x0 + 900 * k}" y2="${y - 26}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)" marker-start="url(#ah)"/>`);
  o.push(t(x0 + 450 * k, y - 38, 'Taken in by photosynthesis: 900', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(x0, y, 380 * k, 90, '#f3d9c8', C.rust, 3.5, 6));
  o.push(rect(x0 + 380 * k, y, 520 * k, 90, C.tealLight, C.tealDark, 3.5, 6));
  o.push(t(x0 + 190 * k, y + 42, '380', { size: 28, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(x0 + 190 * k, y + 70, 'released by respiration', { size: 14, anchor: 'middle' }));
  o.push(t(x0 + 640 * k, y + 42, '520', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(x0 + 640 * k, y + 70, 'net uptake: new plant tissue', { size: 14, anchor: 'middle' }));
  o.push(arrow(x0 + 640 * k, y + 96, x0 + 640 * k, y + 150, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(node(x0 + 640 * k - 170, y + 154, 340, 76, '57.8% stays in the plant', '520 ÷ 900 × 100: growth, then food for animals and decomposers', C.cream, C.olive, 44));
  const n = note(40, 450, 820, [
    'Net uptake = 900 − 380 = 520 units.',
    'Some of the new tissue passes to animals and decomposers when leaves fall or are eaten.',
    ['A growing forest is a store of carbon; if net uptake is zero, the woodland is in balance.', { fill: C.tealDark }],
  ]);
  return svg(W, 450 + n.height + 40, 'A woodland carbon budget', o.join('\n') + n.svg);
}

// ---------- 3. Nitrogen cycle ----------
function nitrogen() {
  const o = [];
  o.push(node(40, 100, 820, 64, 'Nitrogen gas (N₂) in the air', 'about 78% of the air: plants and animals cannot use it directly', C.tealLight, C.tealDark, 80));
  o.push(node(40, 250, 250, 80, 'Ammonium compounds', 'in the soil', '#efe3d6', C.rust, 24));
  o.push(node(620, 250, 240, 80, 'Nitrates', 'in the soil', C.cream, C.olive, 24));
  o.push(node(40, 430, 250, 80, 'Dead organisms', 'and waste such as urea', '#e7ecd6', C.tealDark, 26));
  o.push(node(340, 430, 220, 80, 'Animals', 'proteins from amino acids', '#dfe9f6', C.blue, 26));
  o.push(node(620, 430, 240, 80, 'Plants', 'amino acids and proteins', '#e2efd5', '#3f6b2a', 26));
  // fixing
  o.push(arrow(110, 168, 110, 246, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(lines(120, 196, ['nitrogen-fixing bacteria', '(free in soil, or in', 'legume root nodules)'], { size: 14, weight: 700, fill: C.tealDark }, 17));
  // denitrifying
  o.push(arrow(740, 246, 740, 168, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(lines(732, 196, ['denitrifying bacteria', '(waterlogged soil,', 'little oxygen)'], { size: 14, weight: 700, fill: C.rust, anchor: 'end' }, 17));
  // nitrifying
  o.push(arrow(294, 290, 616, 290, { color: C.olive, marker: 'ahO', w: 3.5 }));
  o.push(t(455, 278, 'nitrifying bacteria (need oxygen)', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  // plants take nitrate
  o.push(arrow(740, 334, 740, 426, { w: 3 }));
  o.push(t(732, 386, 'absorbed by roots', { size: 14, weight: 700, anchor: 'end' }));
  o.push(arrow(616, 470, 564, 470, { w: 3 }));
  o.push(t(590, 458, 'eaten', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(arrow(336, 470, 294, 470, { w: 3 }));
  o.push(t(315, 458, 'death', { size: 14, weight: 700, anchor: 'middle' }));
  // decomposers
  o.push(arrow(160, 426, 160, 334, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(t(168, 386, 'decomposers', { size: 14, weight: 700, fill: C.tealDark }));
  const n = note(40, 545, 820, [
    'Four groups: nitrogen-fixing, nitrifying and denitrifying bacteria, plus decomposers.',
    'Plants take up nitrate through their roots; they cannot take in nitrogen gas.',
    ['Use the group names: specific bacteria names are not required.', { fill: C.tealDark }],
  ]);
  return svg(W, 545 + n.height + 40, 'The nitrogen cycle (Paper 2 only)', o.join('\n') + n.svg);
}

// ---------- 4. Two nitrogen cycle explanations ----------
function chains() {
  const o = [];
  const xs = [40, 252, 464, 676], w = 184, h = 124;
  function chain(y, title, steps, fill, edge, last) {
    o.push(t(40, y - 14, title, { size: 18, weight: 700, fill: edge }));
    steps.forEach((s, i) => {
      o.push(node(xs[i], y, w, h, s[0], s[1], i === steps.length - 1 ? last : fill, edge, 22));
      if (i < steps.length - 1) o.push(arrow(xs[i] + w + 2, y + h / 2, xs[i + 1] - 2, y + h / 2, { w: 3 }));
    });
  }
  chain(140, 'Peas, then wheat: why the next crop grows better', [
    ['Pea roots', 'nitrogen-fixing bacteria in root nodules'],
    ['Nitrate made', 'fixing bacteria make ammonium compounds; nitrifying bacteria make nitrate'],
    ['Peas die', 'or are ploughed in: decomposers release nitrogen compounds into the soil'],
    ['Wheat', 'takes up more nitrate, makes more protein'],
  ], C.tealLight, C.tealDark, C.cream);
  chain(340, 'Flooded field: why the soil lost nitrate', [
    ['Waterlogged soil', 'contains little oxygen'],
    ['Favours bacteria', 'denitrifying bacteria thrive'],
    ['Nitrate to gas', 'nitrates become nitrogen gas, which escapes into the air'],
    ['Poorer growth', 'less nitrate for plants to absorb'],
  ], '#efe3d6', C.rust, '#f3d9c8');
  const n = note(40, 500, 820, [
    'Match each step to a named group: fixing, nitrifying, denitrifying or decomposers.',
    'Nitrification is ammonium to nitrate; denitrification is nitrate to nitrogen gas.',
    ['Do not mix the two up: the names look alike, so write what each one changes.', { fill: C.tealDark }],
  ]);
  return svg(W, 500 + n.height + 40, 'Using the nitrogen cycle to explain two farm examples', o.join('\n') + n.svg);
}

export const figures = [
  { name: '01-carbon-cycle', after: '## 4.10 The carbon cycle', svg: carbon(),
    alt: 'Carbon cycle: carbon dioxide in the air taken in by photosynthesis, passed to animals by feeding, and returned by respiration, decomposition and combustion.',
    caption: 'The carbon cycle: one process removes carbon dioxide and three add it.' },
  { name: '02-carbon-budget', after: '### Worked example 2: a carbon budget', svg: budget(),
    alt: 'Bar of 900 carbon units split into 380 released by respiration and 520 net uptake, which is 57.8 percent.',
    caption: 'The woodland carbon budget: 900 taken in, 380 respired, 520 kept.' },
  { name: '03-nitrogen-cycle', after: '### The route of nitrogen through the cycle', svg: nitrogen(),
    alt: 'Nitrogen cycle: fixing bacteria turn nitrogen gas into ammonium compounds, nitrifying bacteria make nitrates, plants and animals use them, decomposers return ammonium and denitrifying bacteria return nitrogen gas.',
    caption: 'The nitrogen cycle, showing where each group of bacteria and the decomposers act.' },
  { name: '04-nitrogen-examples', after: '### Worked example 5: waterlogged soil', svg: chains(),
    alt: 'Two chains: peas then wheat showing nitrogen fixing and nitrification, and a flooded field showing denitrification.',
    caption: 'Applying the nitrogen cycle: crop rotation and waterlogged soil.' },
];
