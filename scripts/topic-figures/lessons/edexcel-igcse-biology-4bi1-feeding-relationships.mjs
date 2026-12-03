// Figures for Edexcel IGCSE Biology 4BI1, Feeding relationships (4.6 to 4.9). Numbers are the lesson's own:
// biomass 8000, 800, 40 kg; energy 20 000, 2000, 200 kJ; 18 000, 1440, 144 kJ; calf 100 = 40 + 45 + 5 + 10.
import { C, svg, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-igcse-biology-4bi1-feeding-relationships';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');

// ---------- 1. Food chain and trophic levels ----------
function chain() {
  const o = [];
  o.push(t(450, 112, 'Arrows point from the food to the feeder: the direction energy moves', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  const items = [['Grass', 'Producer', '#e2efd5', '#3f6b2a'], ['Grasshopper', 'Primary consumer', C.cream, C.olive], ['Frog', 'Secondary consumer', C.tealLight, C.tealDark], ['Snake', 'Tertiary consumer', '#dfe9f6', C.blue], ['Hawk', 'Quaternary consumer', '#f3d9c8', C.rust]];
  items.forEach(([n, lv, fill, edge], i) => {
    const x = 40 + i * 170;
    o.push(rect(x, 130, 140, 120, fill, edge, 3.5, 14));
    o.push(t(x + 70, 180, n, { size: 18, weight: 700, anchor: 'middle', fill: edge }));
    o.push(lines(x + 70, 212, wrap(lv, 14), { size: 14, anchor: 'middle' }, 18));
    if (i < 4) o.push(arrow(x + 143, 190, x + 167, 190, { w: 3.5 }));
    o.push(arrow(x + 70, 254, x + 70, 306, { w: 2.5, color: C.muted, dash: '6 5' }));
  });
  o.push(rect(40, 310, 820, 64, '#e7ecd6', C.tealDark, 3.5, 14));
  o.push(t(450, 340, 'Decomposers: bacteria and fungi', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 362, 'feed on the dead organisms and waste of every level, returning nutrients', { size: 14, anchor: 'middle' }));
  const n = note(40, 405, 820, [
    'Producers are the first level: they bring in energy from sunlight, absorbed by chlorophyll.',
    'Every other level depends on producers for food.',
    ['An omnivore eats plants and animals, so it can sit at more than one level.', { fill: C.tealDark }],
  ]);
  return svg(W, 405 + n.height + 40, 'A food chain and its trophic levels', o.join('\n') + n.svg);
}

// ---------- 2. Pyramid of biomass ----------
function pyramid() {
  const o = [];
  o.push(t(450, 108, 'Dry biomass in a meadow', { size: 19, weight: 700, anchor: 'middle' }));
  const bars = [['Foxes', 'secondary consumers', '40 kg', 180, '#f3d9c8', C.rust], ['Rabbits', 'primary consumers', '800 kg', 420, C.cream, C.olive], ['Grass', 'producers', '8000 kg', 720, '#e2efd5', '#3f6b2a']];
  bars.forEach(([n, lv, kg, w, fill, edge], i) => {
    const y = 130 + i * 92;
    o.push(rect(450 - w / 2, y, w, 82, fill, edge, 3.5, 8));
    o.push(t(450, y + 36, `${n}: ${kg}`, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(450, y + 62, lv, { size: 15, anchor: 'middle' }));
  });
  o.push(t(700, 285, 'one tenth of the', { size: 14, anchor: 'start', fill: C.muted }));
  o.push(t(700, 303, 'bar below: 800 ÷ 8000', { size: 14, anchor: 'start', fill: C.muted }));
  o.push(arrow(690, 270, 666, 230, { w: 2, color: C.muted }));
  const n = note(40, 430, 820, [
    'Each level is narrower than the one below, so this is a true pyramid shape.',
    'Biomass is dry mass, because the water content of living things varies.',
    ['Stepped, not to scale: 8000 : 800 : 40 would make the bottom bar 200 times as wide as the top.', { fill: C.tealDark }],
  ]);
  return svg(W, 430 + n.height + 40, 'Pyramid of biomass: worked example', o.join('\n') + n.svg);
}

// ---------- 3. The 10% rule ----------
function tenPercent() {
  const o = [];
  const bx = [40, 350, 660], w = 200;
  const bs = [['Grass', '20 000 kJ', '#e2efd5', '#3f6b2a'], ['Grasshopper', '2000 kJ', C.cream, C.olive], ['Frog', '200 kJ', C.tealLight, C.tealDark]];
  bs.forEach(([n, e, fill, edge], i) => {
    o.push(rect(bx[i], 120, w, 96, fill, edge, 3.5, 14));
    o.push(t(bx[i] + w / 2, 160, n, { size: 21, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(bx[i] + w / 2, 194, e, { size: 20, weight: 700, anchor: 'middle' }));
    if (i < 2) {
      o.push(arrow(bx[i] + w + 4, 168, bx[i + 1] - 4, 168, { w: 3.5 }));
      o.push(t((bx[i] + w + bx[i + 1]) / 2, 154, '10%', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
    }
    o.push(arrow(bx[i] + w / 2, 220, bx[i] + w / 2, 262, { w: 2.5, color: C.rust, marker: 'ahR', dash: '6 5' }));
  });
  o.push(rect(40, 266, 820, 140, '#f9efe6', C.rust, 3, 14));
  o.push(t(450, 296, 'About 90% is lost at each transfer', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  const why = [['Respiration', 'released as heat'], ['Not eaten', 'roots, bones, shells, hair'], ['Not digested', 'lost as faeces'], ['Excretion', 'for example urea']];
  why.forEach(([h, d], i) => {
    const x = 56 + i * 199;
    o.push(rect(x, 316, 185, 74, '#ffffff', C.panelEdge, 2, 10));
    o.push(t(x + 92, 345, h, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(x + 92, 370, d, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  const n = note(40, 432, 820, [
    'Frog energy = 10% of 10% of 20 000 kJ = 200 kJ. Show each stage: marks are for the method.',
    'Measured example: 18 000 → 1440 is 8.0%; 1440 → 144 is 10.0%.',
    ['Divide by the energy of the lower level (the one the energy came from).', { fill: C.tealDark }],
  ]);
  return svg(W, 432 + n.height + 40, 'The 10% rule: grass to grasshopper to frog', o.join('\n') + n.svg);
}

// ---------- 4. Calf energy budget ----------
function calf() {
  const o = [];
  const x0 = 50, k = 8, y = 150;
  o.push(t(450, 108, 'A calf is fed 100 units of energy in food', { size: 19, weight: 700, anchor: 'middle' }));
  const segs = [[40, 'faeces', '#f3d9c8', C.rust], [45, 'respiration', C.cream, C.olive], [5, 'urine', '#dfe9f6', C.blue], [10, 'growth', C.tealLight, C.tealDark]];
  let x = x0; const mid = [];
  segs.forEach(([v, , fill, edge]) => {
    o.push(rect(x, y, v * k, 90, fill, edge, 3.5, 4));
    o.push(t(x + (v * k) / 2, y + 55, String(v), { size: v < 8 ? 18 : 28, weight: 700, anchor: 'middle', fill: edge }));
    mid.push(x + (v * k) / 2); x += v * k;
  });
  o.push(t(mid[0], y + 124, '40 lost in faeces', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(mid[1], y + 124, '45 released in respiration', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(line(mid[2], y + 92, mid[2], y + 160, C.blue, 2));
  o.push(t(mid[2] - 6, y + 178, '5 lost in urine', { size: 16, weight: 700, anchor: 'end', fill: C.blue }));
  o.push(line(mid[3], y + 92, mid[3], y + 206, C.tealDark, 2));
  o.push(t(mid[3] + 14, y + 224, '10 remain for growth', { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  const n = note(40, 400, 820, [
    '100 − 40 − 45 − 5 = 10 units; 10 ÷ 100 × 100 = 10% stored as new biomass.',
    'That growth is the energy available to the next feeder, so the 10% figure appears again.',
    ['Humans eating crops directly lose less energy than eating animals fed on the crop.', { fill: C.tealDark }],
  ]);
  return svg(W, 400 + n.height + 40, 'Where did the calf’s energy go?', o.join('\n') + n.svg);
}

export const figures = [
  { name: '01-trophic-levels', after: '## 4.6 Trophic levels', svg: chain(),
    alt: 'Food chain of grass, grasshopper, frog, snake and hawk labelled with trophic levels, with decomposers acting on every level.',
    caption: 'A food chain labelled with trophic levels; arrows point from food to feeder.' },
  { name: '02-biomass-pyramid', after: '#### Worked example 2: drawing a pyramid from data', svg: pyramid(),
    alt: 'Pyramid of biomass with grass 8000 kg at the base, rabbits 800 kg and foxes 40 kg at the top.',
    caption: 'A pyramid of biomass for the meadow example.' },
  { name: '03-ten-percent-rule', after: '### Worked example 4: applying the 10% rule', svg: tenPercent(),
    alt: 'Energy falls from 20 000 kJ in grass to 2000 kJ in the grasshopper and 200 kJ in the frog, with about 90 percent lost at each step.',
    caption: 'The 10% rule applied along grass, grasshopper and frog, with the reasons for the loss.' },
  { name: '04-calf-energy', after: '### Worked example 5: where did the energy go?', svg: calf(),
    alt: 'Bar of 100 energy units split into 40 lost in faeces, 45 in respiration, 5 in urine and 10 for growth.',
    caption: 'The calf energy budget: 10 of 100 units remain for growth.' },
];
