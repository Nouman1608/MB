// Figures for OxfordAQA IGCSE Biology 9201, Energy transferred in ecosystems. Numbers are the lesson's own (invented data in the lesson).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-energy-transferred-in-ecosystems';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };
const person = (cx, y, col) => `<circle cx="${cx}" cy="${y}" r="7" fill="${col}" stroke="${C.ink}" stroke-width="2"/><path d="M${cx - 10},${y + 30} L${cx - 10},${y + 16} Q${cx},${y + 9} ${cx + 10},${y + 16} L${cx + 10},${y + 30} Z" fill="${col}" stroke="${C.ink}" stroke-width="2"/>`;

// ---------- 1. Energy down the chain ----------
function flow() {
  const o = [];
  const nodes = [
    ['Light energy received', '4.5 × 10⁶ kJ', 150, '#f6efc9', C.olive],
    ['Stored by producers', '45 000 kJ', 118, C.tealLight, C.tealDark],
    ['Primary consumers', '4 500 kJ', 90, C.tealLight, C.tealDark],
    ['Secondary consumers', '450 kJ', 66, C.tealLight, C.tealDark],
    ['Tertiary consumers', '45 kJ', 46, C.tealLight, C.tealDark],
  ];
  const pct = ['1 %', '10 %', '10 %', '10 %'];
  nodes.forEach(([a, b, h, fill, edge], i) => {
    const x = 40 + i * 175, cy = 250;
    o.push(rect(x, cy - h / 2, 120, h, fill, edge, 3, 12));
    o.push(t(x + 60, cy - 2, b, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(lines(x + 60, cy + h / 2 + 24, wrap(a, 15), { size: 15, anchor: 'middle', weight: 700, fill: edge }, 18));
    if (i < 4) {
      o.push(arrow(x + 124, cy, x + 171, cy, { w: 3 }));
      o.push(t(x + 147, cy - 12, pct[i], { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
    }
  });
  o.push(t(450, 120, 'A meadow: kJ per m² per year', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 410, 'Box sizes are schematic, not to scale', { size: 14, anchor: 'middle', fill: C.muted, italic: true }));
  return fin(o, 430, [
    'Producers store 1 % of the light: 0.01 × 4 500 000 = 45 000 kJ per m² per year.',
    'Each later step passes on about 10 %, so the figures fall by a factor of 10.',
    ['Very little energy is left by the fourth level: food chains seldom exceed four or five stages.', { fill: C.tealDark }],
  ], 'Energy passing along a food chain');
}

// ---------- 2. Sheep energy budget ----------
function sheep() {
  const o = [];
  const x0 = 50, S = 0.8;
  o.push(t(450, 118, 'A sheep eats grass containing 1 000 kJ', { size: 20, weight: 700, anchor: 'middle' }));
  const parts = [['Lost in faeces and urine', 350, '35 %', '#b8a77a'], ['Transferred by respiration', 520, '52 %', C.rust], ['Stored in new body material', 130, '13 %', C.tealDark]];
  let x = x0;
  parts.forEach(([n, v, p, col], i) => {
    const w = v * S;
    o.push(rect(x, 150, w, 70, col, C.ink, 3, 4));
    o.push(t(x + w / 2, 178, v + ' kJ', { size: 19, weight: 700, anchor: 'middle', fill: i === 1 || i === 2 ? '#ffffff' : C.ink }));
    o.push(t(x + w / 2, 204, p, { size: 16, anchor: 'middle', fill: i === 1 || i === 2 ? '#ffffff' : C.ink }));
    x += w;
  });
  // callouts
  o.push(arrow(x0 + 175 * 0.8 * 1, 340, x0 + 175 * 0.8, 226, { w: 2.5, color: C.muted }));
  o.push(t(x0 + 140, 362, 'Waste materials', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + 140, 384, 'faeces and urine', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(arrow(x0 + (350 + 260) * 0.8, 340, x0 + (350 + 260) * 0.8, 226, { w: 2.5, color: C.muted }));
  o.push(t(x0 + (350 + 260) * 0.8, 362, 'Respiration', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + (350 + 260) * 0.8, 384, 'mostly to the surroundings', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(arrow(x0 + (870 + 65) * 0.8, 340, x0 + (870 + 65) * 0.8, 226, { w: 2.5, color: C.tealDark, marker: 'ahT' }));
  o.push(t(x0 + (870 + 65) * 0.8 + 30, 362, 'Stored', { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(x0 + (870 + 65) * 0.8 + 30, 384, 'for the next consumer', { size: 14, anchor: 'end', fill: C.muted }));
  return fin(o, 420, [
    'Check: 350 + 520 + 130 = 1 000 kJ.',
    'The 13 % that is stored is close to the “about 10 %” passed to the next level.',
    ['Both reasons appear: waste materials (35 %) and respiration (52 %).', { fill: C.tealDark }],
  ], 'Where the energy in grass goes');
}

// ---------- 3. Pyramid of biomass ----------
function pyramid() {
  const o = [];
  const cx = 450, S = 80; // 80 px per cm
  const rows = [
    ['Secondary consumers', 52, 0.104, 'about 1 mm'],
    ['Primary consumers', 480, 0.96, ''],
    ['Producers', 4000, 8.0, ''],
  ];
  rows.forEach(([n, kg, cm, extra], i) => {
    const w = Math.max(cm * S, 3), y = 150 + i * 70;
    o.push(rect(cx - w / 2, y, w, 50, i === 2 ? C.grass : i === 1 ? C.tealLight : C.mustard, C.ink, 2.5, 2));
    o.push(t(36, y + 22, n, { size: 16, weight: 700 }));
    o.push(t(36, y + 42, kg.toLocaleString('en-GB').replace(/,/g, ' ') + ' kg', { size: 15, fill: C.muted }));
    const label = `${cm.toFixed(cm === 8 ? 1 : cm < 0.5 ? 3 : 2)} cm` + (extra ? ` (${extra})` : '');
    o.push(t(cx + w / 2 + 14, y + 31, label, { size: 15, weight: 700 }));
  });
  o.push(t(450, 118, 'Scale: 1 cm = 500 kg. Length = biomass ÷ scale. Dry mass per hectare.', { size: 15, anchor: 'middle', fill: C.muted }));
  return fin(o, 380, [
    'Bars have equal heights, are centred on a line, with producers at the base.',
    'Transfers: 480 ÷ 4 000 × 100 = 12 %, then 52 ÷ 480 × 100 = 10.8 %.',
    ['The top bar is only about a millimetre: say so on your drawing. It shows mass, not numbers.', { fill: C.tealDark }],
  ], 'A pyramid of biomass drawn to scale');
}

// ---------- 4. Crops or beef ----------
function crops() {
  const o = [];
  o.push(t(40, 122, 'Eat the crop directly', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(40, 146, '5.0 × 10⁷ kJ from one hectare per year', { size: 15, fill: C.muted }));
  for (let i = 0; i < 14; i++) o.push(person(70 + i * 56, 170, C.tealDark));
  o.push(t(40, 232, 'about 14 people', { size: 19, weight: 700 }));
  o.push(t(40, 292, 'Feed the crop to cattle first', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(40, 316, '10 % reaches the beef: 5.0 × 10⁶ kJ', { size: 15, fill: C.muted }));
  o.push(person(70, 340, C.rust));
  o.push(t(100, 366, 'about 1 person', { size: 19, weight: 700 }));
  return fin(o, 410, [
    'One person needs 1.0 × 10⁴ kJ a day, so 3.65 × 10⁶ kJ in a year.',
    'Crop: 5.0 × 10⁷ ÷ 3.65 × 10⁶ = 13.7. Beef: 5.0 × 10⁶ ÷ 3.65 × 10⁶ = 1.37.',
    ['One fewer stage means the losses at that stage are avoided: about ten times as many people.', { fill: C.tealDark }],
  ], 'Fewer stages feed more people');
}

export const figures = [
  { name: '01-energy-down-the-chain', after: '### Worked example 1: energy stored by producers', svg: flow(),
    alt: 'Five boxes falling in size: 4.5 million kJ of light, 45 000 kJ stored by producers (1 %), then 4 500, 450 and 45 kJ at 10 % per step.',
    caption: 'Energy along a food chain, using the lesson’s meadow example.' },
  { name: '02-sheep-energy-budget', after: '### Worked example 2: an energy budget for a grazing animal', svg: sheep(),
    alt: 'A bar splitting 1 000 kJ eaten by a sheep into 350 kJ in waste, 520 kJ in respiration and 130 kJ stored in new body material.',
    caption: 'Where the energy in grass goes: waste, respiration and growth.' },
  { name: '03-pyramid-of-biomass', after: '### Worked example 4: working out bar lengths', svg: pyramid(),
    alt: 'Pyramid of biomass with bars of 8.0 cm for 4 000 kg of producers, 0.96 cm for 480 kg of primary consumers and 0.104 cm for 52 kg of secondary consumers.',
    caption: 'Bar lengths at 1 cm per 500 kg: the top bar is about a millimetre.' },
  { name: '04-crops-or-beef', after: '### Worked example 5: crops or beef?', svg: crops(),
    alt: 'Fourteen people fed by eating a crop directly compared with one person fed when the same crop is fed to cattle first.',
    caption: 'Eating the crop directly feeds about ten times as many people from the same land.' },
];
