// Figures for OxfordAQA IGCSE Biology 9201, Photosynthesis. Numbers are the lesson's own (invented data in the lesson).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-photosynthesis';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };

// ---------- 1. Equation ----------
function equation() {
  const o = [];
  o.push(box(40, 150, 220, 110, C.tealLight, C.tealDark, 'Carbon dioxide', 20, { size: 19, weight: 700 }));
  o.push(t(150, 290, 'from the air, enters the leaf', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(290, 214, '+', { size: 34, weight: 700, anchor: 'middle' }));
  o.push(box(320, 150, 190, 110, '#dbe6f3', C.blue, 'Water', 20, { size: 19, weight: 700 }));
  o.push(t(415, 290, 'from the soil, absorbed by roots', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(arrow(522, 205, 608, 205, { w: 4 }));
  o.push(t(565, 180, 'light', { size: 19, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(565, 232, 'energy source', { size: 13, anchor: 'middle', fill: C.olive }));
  o.push(box(620, 120, 240, 70, C.cream, C.olive, 'Glucose', 20, { size: 19, weight: 700 }));
  o.push(t(740, 210, 'used or stored', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(box(620, 230, 240, 60, '#f3d9c8', C.rust, 'Oxygen', 20, { size: 19, weight: 700 }));
  o.push(t(740, 310, 'by-product, released', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(rect(40, 340, 820, 70, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(450, 384, '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂   (light over the arrow)', { size: 21, weight: 700, anchor: 'middle' }));
  return fin(o, 434, [
    'Light is not a reactant: it is the energy source, so it is written over the arrow.',
    'Photosynthesis transfers energy into glucose: the products store more chemical energy.',
    ['Chlorophyll in chloroplasts absorbs the light (in some plant cells and in algae).', { fill: C.tealDark }],
  ], 'Photosynthesis: raw materials and products');
}

// ---------- 2. A day in a closed greenhouse ----------
function day() {
  const o = [];
  const times = ['06:00', '09:00', '12:00', '15:00', '18:00'];
  const X = (i) => 200 + i * 150;
  times.forEach((s, i) => o.push(t(X(i), 112, s, { size: 16, weight: 700, anchor: 'middle', fill: C.muted })));
  const rows = [
    ['Light', '% of maximum', [10, 60, 100, 70, 15], 0, 100, C.mustard],
    ['Carbon dioxide', 'ppm', [600, 420, 250, 230, 300], 200, 650, C.blue],
    ['Temperature', '°C', [14, 20, 26, 25, 19], 10, 30, C.rust],
  ];
  rows.forEach(([name, unit, vals, lo, hi, col], r) => {
    const top = 128 + r * 110, h = 70;
    const Y = (v) => top + h - ((v - lo) / (hi - lo)) * h;
    o.push(rect(40, top - 8, 820, 96, '#ffffff', C.panelEdge, 2, 12));
    o.push(t(54, top + 28, name, { size: 16, weight: 700 }));
    o.push(t(54, top + 50, unit, { size: 13, fill: C.muted }));
    o.push(path(vals.map((v, i) => `${i ? 'L' : 'M'}${X(i)},${Y(v)}`).join(' '), { stroke: col, w: 3.5 }));
    vals.forEach((v, i) => { o.push(dot(X(i), Y(v), col, 7)); o.push(t(X(i), Y(v) < top + 24 ? Y(v) + 26 : Y(v) - 13, String(v), { size: 14, weight: 700, anchor: 'middle' })); });
  });
  o.push(t(54, 450, 'Most likely limiting factor', { size: 15, weight: 700 }));
  [[0, 'Light', C.mustard], [2, 'Carbon dioxide', C.blue], [4, 'Light', C.mustard]].forEach(([i, s, col]) => {
    o.push(rect(X(i) - 62, 462, 124, 36, col === C.blue ? '#dbe6f3' : C.cream, col === C.blue ? C.blue : C.olive, 3, 10));
    o.push(t(X(i), 486, s, { size: 15, weight: 700, anchor: 'middle' }));
  });
  return fin(o, 522, [
    'At 06:00 light is very low (CO₂ is plentiful after overnight respiration).',
    'At 12:00 light is at maximum but CO₂ has fallen from 600 to 250 ppm: CO₂ now limits.',
    ['At 18:00 light is falling again. One factor does not limit all day.', { fill: C.tealDark }],
  ], 'A day in a closed greenhouse (vents closed)');
}

// ---------- 3. Uses of glucose ----------
function uses() {
  const o = [];
  o.push(box(330, 120, 240, 70, C.cream, C.olive, 'Glucose from photosynthesis', 24, { size: 18, weight: 700 }));
  const items = [
    ['Respiration', 'Transfers energy for the plant’s life processes', C.rust, '#f3d9c8'],
    ['Insoluble starch', 'Does not dissolve, so it can be stored in large amounts', C.olive, C.sand],
    ['Fat or oil', 'An energy-rich store, for example in many seeds', C.olive, C.cream],
    ['Cellulose', 'Strengthens the cell wall', C.tealDark, C.tealLight],
    ['Proteins', 'For growth; also needs nitrate ions absorbed from the soil', C.blue, '#dbe6f3'],
  ];
  items.forEach(([h, s, edge, fill], i) => {
    const x = 40 + i * 168;
    o.push(arrow(450, 192, x + 75, 258, { w: 2.5 }));
    o.push(rect(x, 262, 150, 170, fill, edge, 3, 14));
    o.push(cblock(x + 75, 296, h, 13, { size: 16, weight: 700, fill: edge }, 20));
    o.push(lines(x + 75, 338, wrap(s, 17), { size: 13, anchor: 'middle' }, 18));
  });
  return fin(o, 456, [
    'Glucose is a source of chemical energy, or is converted into larger molecules.',
    'Glucose contains carbon, hydrogen and oxygen only: proteins also need nitrogen.',
    ['A plant in nitrate-poor soil grows poorly even in bright light.', { fill: C.tealDark }],
  ], 'What happens to the glucose');
}

// ---------- 4. Gas syringe ----------
function syringe() {
  const o = [];
  const x0 = 130, y0 = 390, X = (m) => x0 + m * 62, Y = (v) => y0 - v * 110;
  o.push(axes(x0, y0, 560, 300, '', 'Volume of oxygen / cm³'));
  o.push(t(x0 + 560 - 4, y0 + 44, 'Time / min', { size: 18, weight: 700, anchor: 'end' }));
  [0, 1, 2].forEach((v) => o.push(line(x0 - 6, Y(v), x0, Y(v), C.ink, 2) + t(x0 - 12, Y(v) + 5, v.toFixed(1), { size: 14, anchor: 'end', fill: C.muted })));
  const pts = [[0, 0.0], [2, 0.6], [4, 1.2], [6, 1.8], [8, 2.4]];
  pts.forEach(([m]) => o.push(line(X(m), y0, X(m), y0 + 6, C.ink, 2) + t(X(m), y0 + 26, String(m), { size: 14, anchor: 'middle', fill: C.muted })));
  o.push(path(pts.map(([m, v], i) => `${i ? 'L' : 'M'}${X(m)},${Y(v)}`).join(' '), { stroke: C.tealDark, w: 3.5 }));
  pts.forEach(([m, v]) => { o.push(dot(X(m), Y(v), C.mustard)); if (m) o.push(t(X(m) - 16, Y(v) - 8, v.toFixed(1), { size: 14, weight: 700, anchor: 'end' })); });
  o.push(rect(640, 270, 220, 110, C.tealLight, C.tealDark, 3, 14));
  o.push(lines(750, 302, ['Rate = volume ÷ time', '= 2.4 cm³ ÷ 8 min', '= 0.30 cm³ per minute'], { size: 16, weight: 700, anchor: 'middle' }, 26));
  return fin(o, 460, [
    'Oxygen given off by a water plant is collected in a gas syringe over a fixed time.',
    'The volume rises by the same amount every 2 minutes, so the rate is constant here.',
    ['Calculate a rate as volume ÷ time, with units such as cm³ per minute.', { fill: C.tealDark }],
  ], 'Measuring the rate of photosynthesis');
}

export const figures = [
  { name: '01-equation', after: '## The equations as a record of atoms', svg: equation(),
    alt: 'Carbon dioxide from the air and water from the soil, with light as the energy source, make glucose and oxygen; the symbol equation 6CO2 + 6H2O gives C6H12O6 + 6O2.',
    caption: 'Photosynthesis: sources of the raw materials, light over the arrow, and the products.' },
  { name: '02-greenhouse-day', after: '## Interacting limiting factors', svg: day(),
    alt: 'Three small graphs of light, carbon dioxide and temperature at 06:00, 09:00, 12:00, 15:00 and 18:00 in a closed greenhouse, with light limiting at 06:00 and 18:00 and carbon dioxide at 12:00.',
    caption: 'A day in a closed greenhouse: the limiting factor changes (the lesson’s invented data).' },
  { name: '03-uses-of-glucose', after: '## What happens to the glucose', svg: uses(),
    alt: 'Glucose leading to five uses: respiration, insoluble starch for storage, fat or oil, cellulose and proteins.',
    caption: 'The uses of glucose in a plant.' },
  { name: '04-gas-syringe-rate', after: '## Planning the required practical', svg: syringe(),
    alt: 'Line graph of oxygen volume against time rising steadily from 0.0 to 2.4 cm³ in 8 minutes, giving a rate of 0.30 cm³ per minute.',
    caption: 'Oxygen collected in a gas syringe: a constant rate of 0.30 cm³ per minute.' },
];
