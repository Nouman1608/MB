// Figures for Edexcel IGCSE Biology 4BI1, Food production (5.1 to 5.9B). Numbers are the lesson's own:
// tomatoes 3.2 -> 4.8 kg per plant, 1000 plants, £1.20 per kg, £600 cost; yeast 8, 20, 46, 12 bubbles per minute.
import { C, svg, t, arrow } from '../style.mjs';
import { axes, line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-igcse-biology-4bi1-food-production';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
function card(x, y, w, h, head, body, fill, edge, n = 28) {
  return rect(x, y, w, h, fill, edge, 3.5, 14) + t(x + w / 2, y + 30, head, { size: 17, weight: 700, anchor: 'middle', fill: edge }) +
    lines(x + w / 2, y + 56, wrap(body, n), { size: 14, anchor: 'middle' }, 19);
}
function flow(steps, y0, fill, edge) {
  const o = [];
  const xs = [40, 335, 630], w = 230, h = 150;
  steps.forEach((st, i) => {
    const row = Math.floor(i / 3), col = i % 3;
    const x = xs[row % 2 === 0 ? col : 2 - col];
    const y = y0 + row * (h + 40);
    o.push(card(x, y, w, h, `${i + 1}. ${st[0]}`, st[1], fill, edge, 27));
    if (col < 2) {
      const nx = xs[row % 2 === 0 ? col + 1 : 1 - col];
      if (row % 2 === 0) o.push(arrow(x + w + 3, y + h / 2, nx - 3, y + h / 2, { w: 3 }));
      else o.push(arrow(x - 3, y + h / 2, nx + w + 3, y + h / 2, { w: 3 }));
    } else if (i < steps.length - 1) {
      o.push(arrow(x + w / 2, y + h + 3, x + w / 2, y + h + 37, { w: 3 }));
    }
  });
  return { s: o.join('\n'), bottom: y0 + Math.ceil(steps.length / 3) * (h + 40) - 40 };
}

// ---------- 1. Glasshouse cost and benefit ----------
function glasshouse() {
  const o = [];
  const x0 = 300;
  o.push(t(40, 112, 'Yield per tomato plant (kg)', { size: 18, weight: 700 }));
  [['Without extra CO₂', 3.2, '#e2efd5', '#3f6b2a'], ['With extra CO₂, controlled temperature', 4.8, C.tealLight, C.tealDark]].forEach(([n, v, fill, edge], i) => {
    const y = 128 + i * 52;
    o.push(lines(x0 - 12, y + 24, wrap(n, 24), { size: 14, anchor: 'end' }, 16));
    o.push(rect(x0, y, v * 90, 40, fill, edge, 3, 5));
    o.push(t(x0 + v * 90 + 12, y + 28, `${v} kg`, { size: 18, weight: 700, fill: edge }));
  });
  o.push(t(x0 + 4.8 * 90 + 90, 128 + 52 + 28, '', {}));
  o.push(t(40, 272, 'Extra income and cost for 1000 plants, per season', { size: 18, weight: 700 }));
  const rows = [['Extra income', '1600 kg × £1.20', 1920, C.cream, C.olive], ['Extra cost', 'carbon dioxide and heating', 600, '#f3d9c8', C.rust], ['Net gain', '£1920 − £600', 1320, C.tealLight, C.tealDark]];
  rows.forEach(([n, sub, v, fill, edge], i) => {
    const y = 288 + i * 56;
    o.push(t(x0 - 12, y + 20, n, { size: 16, weight: 700, anchor: 'end' }));
    o.push(t(x0 - 12, y + 38, sub, { size: 13, anchor: 'end', fill: C.muted }));
    o.push(rect(x0, y, v * 0.2, 44, fill, edge, 3, 5));
    o.push(t(x0 + v * 0.2 + 12, y + 30, `£${v}`, { size: 18, weight: 700, fill: edge }));
  });
  const n = note(40, 478, 820, [
    'Extra yield per plant = 4.8 − 3.2 = 1.6 kg, a 50% increase; for 1000 plants that is 1600 kg.',
    'A net gain of £1320 per season, so the extra investment is worth it.',
    ['Always compare the extra income with the extra cost.', { fill: C.tealDark }],
  ]);
  return svg(W, 478 + n.height + 40, 'Is carbon dioxide and temperature control worth it?', o.join('\n') + n.svg);
}

// ---------- 2. Yeast bubbles per minute ----------
function yeast() {
  const o = [];
  const x0 = 100, y0 = 400, k = 6;
  o.push(axes(x0, y0, 500, 300, '', 'Bubbles per minute'));
  o.push(t(350, y0 + 56, 'Temperature / °C', { size: 18, weight: 700, anchor: 'middle' }));
  [0, 10, 20, 30, 40, 50].forEach((v) => o.push(t(x0 - 10, y0 - v * k + 5, String(v), { size: 14, anchor: 'end', fill: C.muted })));
  const data = [[15, 8], [25, 20], [35, 46], [45, 12]];
  data.forEach(([T, v], i) => {
    const cx = 175 + i * 120;
    const peak = v === 46;
    o.push(rect(cx - 40, y0 - v * k, 80, v * k, peak ? C.cream : C.tealLight, peak ? C.olive : C.tealDark, 3, 4));
    o.push(t(cx, y0 - v * k - 10, String(v), { size: 20, weight: 700, anchor: 'middle', fill: peak ? C.olive : C.tealDark }));
    o.push(t(cx, y0 + 26, String(T), { size: 16, weight: 700, anchor: 'middle' }));
  });
  o.push(rect(640, 130, 220, 110, C.cream, C.olive, 3, 14));
  o.push(t(750, 160, '15 °C to 25 °C', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(750, 190, '(20 − 8) ÷ 8 × 100', { size: 15, anchor: 'middle' }));
  o.push(t(750, 220, '= 150% increase', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(rect(640, 260, 220, 130, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(lines(750, 290, ['Rises to a peak near', '35 °C: enzymes work faster.', 'Falls at 45 °C: enzymes', 'begin to denature.'], { size: 14, anchor: 'middle' }, 21));
  const n = note(40, 480, 820, [
    'Yeast respires anaerobically: glucose → ethanol + carbon dioxide + a little energy.',
    'A layer of oil keeps oxygen out; count bubbles, or use limewater to show the gas is CO₂.',
    ['Only four temperatures: the peak is near 35 °C but the exact optimum is not shown.', { fill: C.tealDark }],
  ]);
  return svg(W, 480 + n.height + 40, 'Yeast anaerobic respiration at four temperatures', o.join('\n') + n.svg);
}

// ---------- 3. Yoghurt ----------
function yoghurt() {
  const f = flow([
    ['Heat the milk', 'Kills unwanted microorganisms, then cool to about 40 to 45 °C'],
    ['Add bacteria', 'Lactobacillus is added to the warm milk'],
    ['Keep warm', 'Hold it warm for several hours: a good rate for the bacterial enzymes'],
    ['Respire lactose', 'The bacteria respire the milk sugar, lactose, and produce lactic acid'],
    ['pH falls', 'Lactic acid lowers the pH, so the milk proteins clump together (curdle)'],
    ['Yoghurt', 'The milk thickens and tastes sour; the low pH stops many other bacteria growing'],
  ], 110, C.cream, C.olive);
  const n = note(40, f.bottom + 30, 820, [
    'Heating before adding the bacteria makes sure only the wanted bacteria grow.',
    'Lactobacillus makes lactic acid, not alcohol.',
    ['Say what the lactic acid does: lowers the pH, so the proteins curdle.', { fill: C.tealDark }],
  ]);
  return svg(W, f.bottom + 30 + n.height + 40, 'Making yoghurt with Lactobacillus', f.s + n.svg);
}

// ---------- 4. Fermenter ----------
function fermenter() {
  const o = [];
  // jacket and vessel
  o.push(rect(350, 150, 200, 260, '#dfe9f6', C.blue, 3.5, 12));
  o.push(rect(366, 166, 168, 228, '#f6f1d9', C.olive, 3, 8));
  o.push(rect(366, 250, 168, 144, '#ead9a0', C.olive, 0, 0));
  o.push(rect(366, 166, 168, 228, 'none', C.olive, 3, 8));
  // motor, shaft, paddles
  o.push(rect(425, 100, 50, 30, C.panelEdge, C.ink, 2.5, 5));
  o.push(line(450, 130, 450, 360, C.ink, 5));
  o.push(rect(405, 290, 90, 10, C.muted, C.ink, 2, 2));
  o.push(rect(405, 350, 90, 10, C.muted, C.ink, 2, 2));
  // air inlet and bubbles
  o.push(line(300, 440, 400, 440, C.tealDark, 5));
  o.push(line(400, 440, 400, 385, C.tealDark, 5));
  [[392, 372], [408, 360], [394, 340], [410, 322]].forEach(([x, y]) => o.push(`<circle cx="${x}" cy="${y}" r="6" fill="#ffffff" stroke="${C.tealDark}" stroke-width="2"/>`));
  // labels (left)
  const L = [
    [128, 'Nutrients', 'sugar for energy, a nitrogen source, minerals', 366, 190],
    [218, 'pH', 'monitored and adjusted', 366, 230],
    [308, 'Optimum temperature', 'enzymes work at their fastest', 366, 280],
    [398, 'Oxygenation', 'sterile air bubbled in for aerobic microorganisms', 300, 440],
  ];
  L.forEach(([y, h, d, lx, ly]) => {
    o.push(t(40, y, h, { size: 16, weight: 700, fill: C.tealDark }));
    o.push(lines(40, y + 20, wrap(d, 30), { size: 14 }, 18));
    if (h !== 'Oxygenation') o.push(line(300, y + 8, lx, ly, C.muted, 2));
  });
  // labels (right)
  const R = [
    [128, 'Aseptic precautions', 'vessel and nutrient medium are sterilised', 540, 160],
    [238, 'Agitation', 'stirring paddles mix nutrients, oxygen and heat evenly', 496, 295],
    [348, 'Cooling water jacket', 'respiration produces heat, so the jacket cools the vessel', 550, 360],
  ];
  R.forEach(([y, h, d, lx, ly]) => {
    o.push(t(610, y, h, { size: 16, weight: 700, fill: C.blue }));
    o.push(lines(610, y + 20, wrap(d, 30), { size: 14 }, 18));
    o.push(line(604, y + 8, lx, ly, C.muted, 2));
  });
  const n = note(40, 480, 820, [
    'A fermenter grows microorganisms in large numbers to make a product such as an antibiotic.',
    'Population doubling every 30 minutes from 1000: after 4 hours, 1000 × 2⁸ = 256 000.',
    ['Agitation means stirring to mix the contents, not heating them.', { fill: C.tealDark }],
  ]);
  return svg(W, 480 + n.height + 40, 'An industrial fermenter and its controlled conditions', o.join('\n') + n.svg);
}

export const figures = [
  { name: '01-glasshouse-cost', after: '### Worked example 1: cost and benefit', svg: glasshouse(),
    alt: 'Bars comparing 3.2 kg and 4.8 kg of tomatoes per plant, and extra income of 1920 pounds, extra cost of 600 pounds and net gain of 1320 pounds.',
    caption: 'The glasshouse worked example: extra yield, extra income and net gain.' },
  { name: '02-yeast-bubbles', after: '### Worked example 3: reading results', svg: yeast(),
    alt: 'Bar chart of yeast bubbles per minute: 8 at 15 degrees, 20 at 25, 46 at 35 and 12 at 45.',
    caption: 'Bubbles per minute for yeast at four temperatures, peaking near 35 °C.' },
  { name: '03-yoghurt-steps', after: '## 5.7 Bacteria and yoghurt', svg: yoghurt(),
    alt: 'Six-step flow from heating milk to adding Lactobacillus, lactic acid lowering the pH and the milk thickening into yoghurt.',
    caption: 'How Lactobacillus turns milk into yoghurt.' },
  { name: '04-fermenter', after: '## 5.8 The industrial fermenter', svg: fermenter(),
    alt: 'Diagram of an industrial fermenter with stirring paddles, sterile air inlet, cooling water jacket and labels for nutrients, pH and temperature.',
    caption: 'An industrial fermenter and why each condition is controlled.' },
];
