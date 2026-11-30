// Figures for Edexcel IGCSE Biology 4BI1, Biological molecules. Numbers are the lesson's own (trypsin data).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-igcse-biology-4bi1-biological-molecules';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
// centred wrapped text block vertically centred on cy
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };

// ---------- 1. Elements and building blocks ----------
function blocks() {
  const o = [];
  const heads = [['Molecule', 40, 150], ['Elements', 235, 190], ['Built from', 470, 170], ['Examples', 685, 175]];
  heads.forEach(([h, x, w]) => o.push(t(x + w / 2, 108, h, { size: 17, weight: 700, anchor: 'middle', fill: C.muted })));
  const rows = [
    ['Carbohydrate', 'Carbon, hydrogen, oxygen', 'Simple sugars', 'Starch (plants) and glycogen (animals), from glucose', C.cream, C.olive],
    ['Protein', 'Carbon, hydrogen, oxygen, nitrogen (some also sulfur)', 'Amino acids', 'Enzymes, haemoglobin, muscle protein', C.tealLight, C.tealDark],
    ['Lipid (fat or oil)', 'Carbon, hydrogen, oxygen', 'Fatty acids and glycerol', 'Fats in adipose tissue, oils in seeds', '#f3d9c8', C.rust],
  ];
  rows.forEach(([m, e, b, ex, fill, edge], i) => {
    const y = 122 + i * 118, h = 98, cy = y + h / 2;
    o.push(rect(40, y, 150, h, fill, edge, 3.5, 14));
    o.push(cblock(115, cy, m, 12, { size: 19, weight: 700 }, 24));
    o.push(rect(235, y, 190, h, '#ffffff', edge, 2.5, 14));
    o.push(cblock(330, cy, e, 20, { size: 16 }, 21));
    o.push(rect(470, y, 170, h, '#ffffff', edge, 2.5, 14));
    o.push(cblock(555, cy, b, 20, { size: 16 }, 21));
    o.push(rect(685, y, 175, h, '#ffffff', edge, 2.5, 14));
    o.push(cblock(772, cy, ex, 22, { size: 15 }, 20));
    o.push(arrow(192, cy, 233, cy, { w: 2.5 }));
    o.push(arrow(427, cy, 468, cy, { w: 2.5 }));
    o.push(arrow(642, cy, 683, cy, { w: 2.5 }));
  });
  const n = note(40, 490, 820, [
    'Nitrogen is the element that marks out a protein.',
    'Starch and glycogen are both made of many glucose units: same building block.',
    ['Large molecules store well: less soluble, so no osmosis problem for the cell.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Large molecules and their building blocks', o.join('\n'));
}

// ---------- 2. Food tests ----------
function tests() {
  const o = [];
  o.push(t(60, 110, 'Test for', { size: 17, weight: 700, fill: C.muted }));
  o.push(t(210, 110, 'Method', { size: 17, weight: 700, fill: C.muted }));
  o.push(t(590, 110, 'Positive', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' }));
  o.push(t(760, 110, 'Negative', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' }));
  const rows = [
    ['Glucose', 'Benedict’s solution, heat in water bath (about 80 °C)', ['#6aa84f', '#e3c93a', '#e08a2e', '#b0391f'], 'green to brick-red', '#3b78c9', 'stays blue'],
    ['Starch', 'A few drops of iodine solution', ['#1b2240'], 'blue-black', '#c47a2c', 'stays orange-brown'],
    ['Protein', 'Biuret solution', ['#8a5ea8'], 'purple (lilac)', '#3b78c9', 'stays blue'],
    ['Fat', 'Shake with ethanol, pour into water', ['#f4f1e6'], 'cloudy white emulsion', '#e7f1f3', 'stays clear'],
  ];
  rows.forEach(([name, method, pos, posLbl, neg, negLbl], i) => {
    const y = 122 + i * 74;
    o.push(rect(40, y, 820, 62, '#ffffff', C.panelEdge, 2, 12));
    o.push(t(60, y + 38, name, { size: 20, weight: 700 }));
    o.push(lines(210, y + 28, wrap(method, 34), { size: 15 }, 19));
    const sw = 28, total = pos.length * sw;
    pos.forEach((c, k) => o.push(rect(590 - total / 2 + k * sw, y + 8, sw, 26, c, C.ink, 2, 3)));
    o.push(t(590, y + 54, posLbl, { size: 13, anchor: 'middle', fill: C.muted }));
    o.push(rect(760 - 40, y + 8, 80, 26, neg, C.ink, 2, 3));
    o.push(t(760, y + 54, negLbl, { size: 13, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 448, 'Benedict’s colour after heating: the more glucose, the further along', { size: 17, weight: 700, anchor: 'middle' }));
  const sc = [['#3b78c9', 'blue', 'none'], ['#6aa84f', 'green', 'trace'], ['#e3c93a', 'yellow', ''], ['#e08a2e', 'orange', ''], ['#b0391f', 'brick-red', 'most']];
  sc.forEach(([c, n1, n2], i) => {
    const x = 70 + i * 160;
    o.push(rect(x, 462, 130, 38, c, C.ink, 2.5, 6));
    o.push(t(x + 65, 522, n1 + (n2 ? ` (${n2})` : ''), { size: 15, anchor: 'middle', weight: 700 }));
    if (i < 4) o.push(arrow(x + 134, 481, x + 156, 481, { w: 2.5 }));
  });
  const nt = note(40, 545, 820, [
    'Three juices heated for 5 minutes: A yellow, B brick-red, C green.',
    'Glucose, highest first: B, A, C. Keep volumes, temperature and time the same.',
    ['Heat tubes in a water bath, not a flame, and keep ethanol away from flames.', { fill: C.tealDark }],
  ]);
  o.push(nt.svg);
  return svg(W, 545 + nt.height + 40, 'The four food tests and what you see', o.join('\n'));
}

// ---------- 3. Enzyme active site ----------
function enzyme() {
  const o = [];
  const body = (cx, cy, bad) => path(bad
    ? `M${cx - 80},${cy - 40} L${cx - 58},${cy - 40} L${cx - 42},${cy - 18} L${cx + 40},${cy - 18} L${cx + 56},${cy - 40} L${cx + 80},${cy - 40} L${cx + 80},${cy + 50} L${cx - 80},${cy + 50} Z`
    : `M${cx - 80},${cy - 40} L${cx - 30},${cy - 40} L${cx - 18},${cy - 10} L${cx + 18},${cy - 10} L${cx + 30},${cy - 40} L${cx + 80},${cy - 40} L${cx + 80},${cy + 50} L${cx - 80},${cy + 50} Z`,
  { fill: C.tealLight, stroke: C.tealDark, w: 3.5 });
  const sub = (cx, y, col = C.mustard) => path(`M${cx - 30},${y} L${cx + 30},${y} L${cx + 18},${y + 30} L${cx - 18},${y + 30} Z`, { fill: col, stroke: C.ink, w: 3 });
  const cy = 250;
  const xs = [120, 340, 560, 780];
  const cap = [['1. Substrate meets', 'enzyme'], ['2. Complex forms,', 'reaction happens'], ['3. Products leave;', 'enzyme reused'], ['Too hot: active site', 'shape changes']];
  xs.forEach((cx, i) => {
    o.push(body(cx, cy, i === 3));
    o.push(t(cx, cy + 25, 'enzyme', { size: 15, anchor: 'middle', fill: C.tealDark, weight: 700 }));
    o.push(lines(cx, cy + 90, cap[i], { size: 16, weight: 700, anchor: 'middle', fill: i === 3 ? C.rust : C.ink }, 21));
  });
  o.push(sub(120, 140));
  o.push(arrow(120, 176, 120, 222, { w: 2.5 }));
  o.push(sub(340, cy - 40));
  o.push(t(340, cy - 60, 'enzyme–substrate complex', { size: 14, anchor: 'middle', weight: 700 }));
  o.push(path('M505,150 L525,150 L525,180 L513,180 Z', { fill: C.mustard, stroke: C.ink, w: 3 }));
  o.push(path('M595,150 L615,150 L607,180 L595,180 Z', { fill: C.mustard, stroke: C.ink, w: 3 }));
  o.push(arrow(548, 222, 522, 190, { w: 2.5 }));
  o.push(arrow(572, 222, 598, 190, { w: 2.5 }));
  o.push(t(560, 132, 'two products', { size: 14, anchor: 'middle', weight: 700 }));
  o.push(sub(780, 140));
  o.push(arrow(780, 176, 780, 205, { w: 2.5, color: C.rust, marker: 'ahR' }));
  o.push(t(780, 125, 'does not fit', { size: 14, anchor: 'middle', weight: 700, fill: C.rust }));
  const n = note(40, 400, 820, [
    'Each active site has a specific shape: only a complementary substrate fits.',
    'Enzymes are proteins, not living things: they are denatured, never “killed”.',
    ['Say that the shape of the active site changes, not that it is “destroyed”.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'How an enzyme works, and what heat does to it', o.join('\n'));
}

// ---------- 4. Trypsin and temperature ----------
function temp() {
  const o = [];
  const x0 = 100, y0 = 400, X = (T) => x0 + 30 + (T - 20) * 9.5, Y = (r) => y0 - r * 22;
  o.push(axes(x0, y0, 440, 290, '', 'Rate (1000 ÷ time) / s⁻¹'));
  o.push(t(320, y0 + 56, 'Temperature / °C', { size: 18, weight: 700, anchor: 'middle' }));
  [0, 4, 8, 12].forEach((r) => { o.push(t(x0 - 10, Y(r) + 5, String(r), { size: 14, anchor: 'end', fill: C.muted })); });
  const pts = [[20, 3.3], [30, 6.3], [40, 10.5], [50, 7.1], [60, 1.7]];
  pts.forEach(([T]) => o.push(line(X(T), y0, X(T), y0 + 6, C.ink, 2) + t(X(T), y0 + 24, String(T), { size: 14, anchor: 'middle', fill: C.muted })));
  o.push(dash(X(40), Y(10.5), X(40), y0, C.tealDark));
  o.push(path(pts.map(([T, r], i) => `${i ? 'L' : 'M'}${X(T)},${Y(r)}`).join(' '), { stroke: C.tealDark, w: 3.5 }));
  pts.forEach(([T, r]) => { o.push(dot(X(T), Y(r), C.mustard)); o.push(t(X(T) + 14, T <= 30 ? Y(r) + 26 : Y(r) - 12, String(r), { size: 15, weight: 700 })); });
  o.push(t(X(40) - 14, Y(10.5) - 40, 'optimum about 40 °C', { size: 15, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(rect(600, 130, 260, 120, C.tealLight, C.tealDark, 3, 14));
  o.push(t(730, 158, 'Below the optimum', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(lines(730, 184, ['More kinetic energy, more', 'collisions, more enzyme–', 'substrate complexes per second'], { size: 14, anchor: 'middle' }, 19));
  o.push(rect(600, 275, 260, 120, '#f3d9c8', C.rust, 3, 14));
  o.push(t(730, 303, 'Above the optimum', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(lines(730, 329, ['Active site shape changes,', 'substrate no longer fits,', 'enzyme is denatured'], { size: 14, anchor: 'middle' }, 19));
  const n = note(40, 470, 820, [
    'Trypsin digests milk protein until the cloudy mixture goes clear. Rate = 1 ÷ time.',
    'A shorter time means a faster rate (×1000 here for convenient numbers).',
    ['Quote figures: rises from 3.3 to 10.5, then falls to 1.7 at 60 °C.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Trypsin and temperature: rate of reaction', o.join('\n'));
}

export const figures = [
  { name: '01-building-blocks', after: '## 1. Elements and building blocks (2.7–2.8)', svg: blocks(),
    alt: 'Three rows showing carbohydrate, protein and lipid with their elements, building blocks and examples.',
    caption: 'Elements, building blocks and examples of the three large molecules.' },
  { name: '02-food-tests', after: '## 2. Food tests done well (2.9)', svg: tests(),
    alt: 'Table of four food tests with positive and negative colours, plus a Benedict’s colour scale from blue to brick-red.',
    caption: 'The four food tests, and the Benedict’s colour scale for glucose.' },
  { name: '03-active-site', after: '## 3. Enzymes as biological catalysts (2.10)', svg: enzyme(),
    alt: 'Four panels: substrate meets enzyme, complex forms, products leave, and a denatured enzyme whose active site no longer fits.',
    caption: 'The active site: a complementary substrate fits, and a changed shape does not.' },
  { name: '04-trypsin-temperature', after: '## 4. Temperature (2.11–2.12)', svg: temp(),
    alt: 'Line graph of trypsin reaction rate against temperature rising from 3.3 at 20 °C to 10.5 at 40 °C then falling to 1.7 at 60 °C.',
    caption: 'Trypsin rate against temperature, using the worked example data.' },
];
