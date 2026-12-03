// Figures for OxfordAQA IGCSE Biology 9201, Decay and the carbon cycle. Numbers are the lesson's own (invented data in the lesson).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-decay-and-the-carbon-cycle';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };

// ---------- 1. Conditions for decay ----------
function conditions() {
  const o = [];
  const cards = [
    ['Warm', 'Enzymes work faster; microorganisms grow and reproduce faster. Too hot and enzymes are damaged.', C.sand, C.olive],
    ['Moist', 'Microorganisms need water to be active and to absorb the soluble products.', C.tealLight, C.tealDark],
    ['Aerobic', 'Oxygen is needed for the aerobic respiration that supplies energy for growth and reproduction.', '#dbe6f3', C.blue],
  ];
  cards.forEach(([h, s, fill, edge], i) => {
    const x = 40 + i * 285;
    o.push(rect(x, 112, 250, 190, fill, edge, 3.5, 14));
    o.push(t(x + 125, 148, h, { size: 24, weight: 700, anchor: 'middle', fill: edge }));
    o.push(lines(x + 125, 182, wrap(s, 27), { size: 16, anchor: 'middle' }, 22));
    o.push(arrow(x + 125, 306, x + 125, 346, { w: 3, color: edge, marker: 'ah' }));
  });
  o.push(box(160, 350, 580, 56, '#ffffff', C.tealDark, 'Microorganisms digest the dead material faster: faster decay', 70, { weight: 700 }));
  return fin(o, 430, [
    'Decay is fastest in warm, moist, aerobic conditions. Remove any one and it slows.',
    'Frozen, dry or waterlogged surroundings preserve dead material for a long time.',
    ['Peat bogs are waterlogged and acidic with little oxygen: decay is very slow.', { fill: C.tealDark }],
  ], 'Three conditions that speed up decay');
}

// ---------- 2. Composting bars ----------
function compost() {
  const o = [];
  const x0 = 110, y0 = 380, S = 6; // 6 px per g, 40 g = 240 px
  o.push(axes(x0, y0, 720, 290, '', 'Dry mass left after 28 days / g'));
  [0, 10, 20, 30, 40].forEach((v) => o.push(line(x0 - 6, y0 - v * S, x0, y0 - v * S, C.ink, 2) + t(x0 - 12, y0 - v * S + 5, String(v), { size: 14, anchor: 'end', fill: C.muted })));
  o.push(dash(x0, y0 - 40 * S, x0 + 700, y0 - 40 * S, C.rust));
  o.push(t(x0 + 700, y0 - 40 * S - 8, 'start: 40.0 g', { size: 14, anchor: 'end', fill: C.rust, weight: 700 }));
  const bars = [
    ['Warm, moist, with air', 12.0, '70.0', C.tealDark],
    ['Warm, moist, waterlogged', 31.0, '22.5', C.blue],
    ['Cold, moist, with air', 29.0, '27.5', C.mustard],
    ['Warm, dry, with air', 34.0, '15.0', C.rock],
  ];
  bars.forEach(([name, v, p, col], i) => {
    const x = x0 + 45 + i * 170;
    o.push(rect(x, y0 - v * S, 100, v * S, col, C.ink, 2.5, 3));
    o.push(t(x + 50, y0 - v * S - 10, v.toFixed(1) + ' g', { size: 17, weight: 700, anchor: 'middle' }));
    o.push(lines(x + 50, y0 + 24, wrap(name, 16), { size: 14, anchor: 'middle', weight: 700 }, 18));
    o.push(t(x + 50, y0 + 66, p + ' % lost', { size: 14, anchor: 'middle', fill: C.muted }));
  });
  return fin(o, 470, [
    'Four bags of identical grass clippings, 40.0 g dry mass each, left for 28 days.',
    'Fastest decay: warm, moist, aerobic. Each missing condition slows decay.',
    ['Dry: water is limiting. Waterlogged: oxygen matters. Mass lost is mostly CO₂.', { fill: C.tealDark }],
  ], 'Comparing four composting conditions');
}

// ---------- 3. Carbon cycle ----------
function cycle() {
  const o = [];
  o.push(box(350, 100, 200, 70, C.cream, C.olive, 'Carbon dioxide in the air', 20, { weight: 700, size: 17 }));
  o.push(box(40, 100, 200, 56, '#ffffff', C.olive, 'Wood and fossil fuels', 20));
  o.push(box(40, 262, 200, 70, C.tealLight, C.tealDark, 'Plants and algae: carbohydrates, fats, proteins', 24, { size: 15 }, 20));
  o.push(box(660, 262, 200, 70, '#f3d9c8', C.rust, 'Animals: fats and proteins', 22, { size: 15 }, 20));
  o.push(box(200, 470, 240, 64, C.rock, C.rockDark, 'Dead bodies and waste', 24, { size: 16 }));
  o.push(box(560, 470, 260, 64, C.sand, C.olive, 'Microorganisms and detritus feeders', 26, { size: 15 }, 20));
  // arrows
  const A = (x1, y1, x2, y2, c = 'ah', col = C.ink) => o.push(arrow(x1, y1, x2, y2, { w: 3, marker: c, color: col }));
  A(242, 128, 348, 128); o.push(t(295, 118, 'combustion', { size: 13, anchor: 'middle', weight: 700 }));
  A(390, 172, 210, 258, 'ahT', C.tealDark); o.push(t(318, 238, 'photosynthesis', { size: 14, weight: 700, fill: C.tealDark }));
  A(90, 258, 350, 140); o.push(t(190, 196, 'respiration', { size: 14, weight: 700, anchor: 'end' }));
  A(700, 258, 520, 172); o.push(t(700, 218, 'respiration', { size: 14, weight: 700 }));
  A(242, 296, 658, 296, 'ahR', C.rust); o.push(t(450, 286, 'eaten by animals (feeding)', { size: 14, weight: 700, anchor: 'middle', fill: C.rust }));
  A(120, 334, 250, 468); o.push(t(150, 410, 'die', { size: 14, weight: 700 }));
  A(700, 334, 440, 482); o.push(t(640, 440, 'die; waste', { size: 14, weight: 700 }));
  A(442, 502, 558, 502); o.push(t(500, 560, 'feeding, decay', { size: 13, anchor: 'middle', weight: 700 }));
  o.push(line(820, 502, 880, 502, C.ink, 3)); o.push(line(880, 502, 880, 128, C.ink, 3)); A(880, 128, 552, 128);
  o.push(t(716, 118, 'respiration of microorganisms', { size: 13, weight: 700, anchor: 'middle' }));
  return fin(o, 585, [
    'Carbon is carbon dioxide in the air and carbohydrates, fats and proteins in living things.',
    'Photosynthesis moves carbon into organisms; respiration and combustion return it.',
    ['Carbon is never used up, only moved.', { fill: C.tealDark }],
  ], 'The carbon cycle');
}

// ---------- 4. Forest carbon budget ----------
function budget() {
  const o = [];
  const x0 = 140, S = 1;
  const seg = (x, y, w, col, lbl) => rect(x, y, w, 46, col, C.ink, 2.5, 3) + (lbl ? t(x + w / 2, y + 29, lbl, { size: 16, weight: 700, anchor: 'middle', fill: col === C.tealDark || col === C.blue ? '#ffffff' : C.ink }) : '');
  o.push(t(x0, 118, 'Units of carbon per year (invented data)', { size: 16, weight: 700, fill: C.muted }));
  // removed
  o.push(t(20, 168, 'Removed', { size: 16, weight: 700 }));
  o.push(seg(x0, 140, 640, C.grass, '640 by photosynthesis'));
  // stable
  o.push(t(20, 238, 'Returned', { size: 16, weight: 700 }));
  o.push(t(20, 258, '(stable)', { size: 14, fill: C.muted }));
  let x = x0;
  const parts = [[250, C.tealDark, '250'], [40, C.mustard, ''], [330, C.blue, '330'], [20, C.rust, '']];
  parts.forEach(([w, col, l]) => { o.push(seg(x, 220, w, col, l)); x += w; });
  o.push(t(x0 + 650, 248, '= 640', { size: 18, weight: 700 }));
  // after
  o.push(t(20, 328, 'Returned', { size: 16, weight: 700 }));
  o.push(t(20, 348, '(combustion 50)', { size: 14, fill: C.muted }));
  x = x0;
  [[250, C.tealDark, '250'], [40, C.mustard, ''], [330, C.blue, '330'], [20, C.rust, '']].forEach(([w, col, l]) => { o.push(seg(x, 310, w, col, l)); x += w; });
  o.push(rect(x, 310, 30, 46, '#ffffff', C.rust, 3));
  o.push(dash(x0 + 640, 140, x0 + 640, 360, C.ink));
  o.push(t(x + 38, 338, '= 670', { size: 18, weight: 700 }));
  o.push(t(x0 + 640, 386, 'extra 30 units not balanced by removal: +30 to the atmosphere each year', { size: 15, weight: 700, anchor: 'end', fill: C.rust }));
  // legend
  [[C.tealDark, 'plant respiration'], [C.mustard, 'animal respiration (40)'], [C.blue, 'respiration of microorganisms in decay'], [C.rust, 'combustion: 20, then 50 (white block = extra 30)']].forEach(([c, s], i) => {
    const lx = 40 + (i % 2) * 420, ly = 422 + Math.floor(i / 2) * 28;
    o.push(rect(lx, ly - 14, 18, 18, c, C.ink, 2, 3));
    o.push(t(lx + 28, ly + 1, s, { size: 15 }));
  });
  return fin(o, 490, [
    'Stable forest: 640 removed, 250 + 40 + 330 + 20 = 640 returned, net change 0.',
    'With 30 more units from fossil fuel burning, 670 returned minus 640 removed = +30.',
    ['Removal equals return in a stable community; extra combustion makes CO₂ build up.', { fill: C.tealDark }],
  ], 'A carbon budget for a stable forest');
}

export const figures = [
  { name: '01-conditions-for-decay', after: '### Conditions for decay', svg: conditions(),
    alt: 'Three cards for warm, moist and aerobic conditions with the reason each speeds decay, all leading to faster digestion of dead material by microorganisms.',
    caption: 'Warm, moist and aerobic conditions speed up decay.' },
  { name: '02-composting-conditions', after: '### Worked example 1: comparing four composting conditions', svg: compost(),
    alt: 'Bar chart of dry mass left after 28 days from 40.0 g: 12.0 g warm moist with air, 31.0 g waterlogged, 29.0 g cold moist with air, 34.0 g warm dry with air.',
    caption: 'Dry mass left after 28 days in four composting conditions (the lesson’s invented data).' },
  { name: '03-carbon-cycle', after: '## The carbon cycle', svg: cycle(),
    alt: 'Diagram of the carbon cycle: photosynthesis moves carbon dioxide into plants and algae, feeding passes it to animals, death and waste pass it to microorganisms, and respiration and combustion return carbon dioxide to the air.',
    caption: 'The carbon cycle: photosynthesis removes carbon dioxide; respiration and combustion return it.' },
  { name: '04-forest-carbon-budget', after: '### Worked example 3: a carbon budget for a stable forest', svg: budget(),
    alt: 'Bars showing 640 units of carbon removed, 640 returned in a stable forest, and 670 returned when combustion rises by 30 units, adding 30 units to the atmosphere.',
    caption: 'A stable forest balances removal and return; extra combustion adds 30 units a year.' },
];
