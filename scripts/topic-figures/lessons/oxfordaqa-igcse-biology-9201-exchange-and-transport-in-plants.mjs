// Figures for OxfordAQA IGCSE Biology 9201, Exchange and transport in plants. Numbers are the lesson's own (invented data in the lesson).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-exchange-and-transport-in-plants';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };
const ell = (cx, cy, rx, ry, fill, edge, sw = 2.5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;

// ---------- 1. Route of CO2 into a leaf ----------
function route() {
  const o = [];
  o.push(rect(100, 130, 500, 24, C.tealLight, C.tealDark, 2.5, 3));
  o.push(rect(100, 154, 500, 150, '#eef5e6', C.tealDark, 2.5, 0));
  o.push(rect(100, 304, 200, 24, C.tealLight, C.tealDark, 2.5, 3));
  o.push(rect(400, 304, 200, 24, C.tealLight, C.tealDark, 2.5, 3));
  o.push(ell(314, 316, 14, 16, C.grass, C.tealDark, 3));
  o.push(ell(386, 316, 14, 16, C.grass, C.tealDark, 3));
  [[160, 200], [240, 214], [160, 266], [250, 268], [470, 200], [540, 214], [470, 266], [550, 266], [350, 220]].forEach(([x, y]) => {
    o.push(ell(x, y, 38, 28, '#ffffff', C.tealDark, 2.5));
    [[-14, -6], [10, 2], [-4, 10]].forEach(([dx, dy]) => o.push(ell(x + dx, y + dy, 6, 4, C.grass, C.tealDark, 1.5)));
  });
  o.push(arrow(340, 400, 340, 252, { w: 3.5, color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(362, 262, 362, 400, { w: 3.5, color: C.rust, marker: 'ahR' }));
  o.push(t(330, 424, 'CO₂ in', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(372, 424, 'O₂ out', { size: 16, weight: 700, fill: C.rust }));
  const L = [['epidermis', 142, 602, 142], ['mesophyll cell with', 206, 590, 200], ['guard cell', 318, 402, 318]];
  L.forEach(([s, y, px, py]) => { o.push(t(640, y + 5, s, { size: 15, weight: 700 })); o.push(arrow(636, y, px + 6, py, { w: 1.8, color: C.muted })); });
  o.push(t(640, 228, 'chloroplasts', { size: 15, weight: 700 }));
  o.push(t(100, 114, 'Schematic cross-section', { size: 14, fill: C.muted, italic: true }));
  o.push(t(410, 114, 'air space', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(arrow(410, 120, 410, 236, { w: 1.8, color: C.muted }));
  o.push(t(296, 352, 'stoma (pore)', { size: 15, weight: 700, anchor: 'end' }));
  o.push(arrow(300, 346, 336, 326, { w: 1.8, color: C.muted }));
  // route chips
  const chips = ['Air outside the leaf', 'Stoma (pore)', 'Air spaces inside the leaf', 'Cell wall and membrane of a mesophyll cell', 'Chloroplast, where it is used'];
  chips.forEach((s, i) => {
    const x = 40 + i * 168;
    o.push(box(x, 456, 148, 76, i === 4 ? C.tealLight : '#ffffff', C.tealDark, s, 17, { size: 14 }, 18));
    if (i < 4) o.push(arrow(x + 150, 494, x + 166, 494, { w: 2.5 }));
  });
  return fin(o, 556, [
    'Carbon dioxide enters by diffusion, from higher to lower concentration.',
    'Photosynthesis uses it inside the cells, so the concentration inside stays lower than outside.',
    ['Oxygen made in photosynthesis diffuses the other way, out through the stomata.', { fill: C.tealDark }],
  ], 'The route of a carbon dioxide molecule into a leaf');
}

// ---------- 2. Guard cells ----------
function guard() {
  const o = [];
  const cres = (c, y, g, bow, dir) => {
    const x = c + dir * g, ox = c + dir * (g + 34), ix = c + dir * (g + bow);
    return path(`M${x},${y - 56} C${ox},${y - 36} ${ox},${y + 36} ${x},${y + 56} C${ix},${y + 30} ${ix},${y - 30} ${x},${y - 56} Z`, { fill: C.grass, stroke: C.tealDark, w: 3.5 });
  };
  const panelX = [40, 470];
  const data = [
    ['Plenty of water', 'Guard cells swell: stoma opens', 'open', C.tealLight, C.tealDark],
    ['Water lost faster than replaced', 'Guard cells lose water: stoma closes', 'closed', '#f3d9c8', C.rust],
  ];
  data.forEach(([h, s, st, fill, edge], i) => {
    const x = panelX[i], c = x + 195;
    o.push(rect(x, 112, 390, 320, fill, edge, 3.5, 14));
    o.push(t(c, 146, h, { size: 19, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(c, 170, s, { size: 15, anchor: 'middle' }));
    const g = st === 'open' ? 14 : 1.5, bow = st === 'open' ? 12 : 0;
    o.push(cres(c, 270, g, bow, -1));
    o.push(cres(c, 270, g, bow, 1));
    o.push(t(c, 360, 'schematic view from above', { size: 13, anchor: 'middle', fill: C.muted, italic: true }));
    if (st === 'open') {
      o.push(arrow(c - 78, 200, c - 18, 250, { w: 3, color: C.tealDark, marker: 'ahT' }));
      o.push(t(c - 84, 196, 'CO₂ in', { size: 14, weight: 700, anchor: 'end', fill: C.tealDark }));
      o.push(arrow(c + 18, 250, c + 78, 200, { w: 3, color: C.rust, marker: 'ahR' }));
      o.push(t(c + 84, 190, 'O₂, water', { size: 14, weight: 700, fill: C.rust }));
      o.push(t(c + 84, 208, 'vapour out', { size: 14, weight: 700, fill: C.rust }));
      o.push(lines(c, 396, ['Photosynthesis proceeds;', 'some water is lost'], { size: 15, weight: 700, anchor: 'middle' }, 20));
    } else {
      o.push(lines(c, 396, ['Prevents wilting; less CO₂ enters,', 'so photosynthesis slows'], { size: 15, weight: 700, anchor: 'middle' }, 20));
    }
  });
  return fin(o, 456, [
    'The stoma is the pore; the guard cells surround it and control its size.',
    'Stomata let CO₂ in and O₂ out for photosynthesis, and they help control water loss.',
    ['The cost of closing: carbon dioxide can no longer enter freely.', { fill: C.tealDark }],
  ], 'Guard cells open and close the stoma');
}

// ---------- 3. Where is water lost ----------
function loss() {
  const o = [];
  const x0 = 110, y0 = 370, S = 6.5;
  o.push(axes(x0, y0, 720, 280, '', 'Mass lost in 24 hours / %'));
  [0, 10, 20, 30].forEach((v) => o.push(line(x0 - 6, y0 - v * S, x0, y0 - v * S, C.ink, 2) + t(x0 - 12, y0 - v * S + 5, String(v), { size: 14, anchor: 'end', fill: C.muted })));
  const bars = [['A', 'No jelly', 35, '35', C.blue], ['B', 'Upper surface covered', 32, '32', C.mustard], ['C', 'Lower surface covered', 5.7, '5.7', C.tealDark], ['D', 'Both surfaces covered', 1.3, '1.3', C.rust]];
  bars.forEach(([k, name, v, lbl, col], i) => {
    const x = x0 + 50 + i * 170;
    o.push(rect(x, y0 - v * S, 100, v * S, col, C.ink, 2.5, 3));
    o.push(t(x + 50, y0 - v * S - 10, lbl + ' %', { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + 50, y0 + 24, 'Leaf ' + k, { size: 15, weight: 700, anchor: 'middle' }));
    o.push(lines(x + 50, y0 + 44, wrap(name, 18), { size: 14, anchor: 'middle', fill: C.muted }, 18));
  });
  return fin(o, 460, [
    'Petroleum jelly is waterproof. Compare percentage loss, as the leaves start at different masses.',
    'Covering the lower surface (C) cut water loss far more than the upper (B).',
    ['The lower surface has most stomata here, so most water vapour leaves through stomata.', { fill: C.tealDark }],
  ], 'Where is water lost? A leaf experiment');
}

// ---------- 4. Xylem and phloem ----------
function pair() {
  const o = [];
  o.push(t(300, 110, 'Xylem', { size: 22, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(690, 110, 'Phloem', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  const rows = [
    ['Carries', 'Water and mineral ions', 'Dissolved sugars'],
    ['Direction', 'Roots to stem and leaves (transpiration stream)', 'Leaves to growing regions and storage organs; up or down (translocation)'],
    ['Cells', 'Long hollow tubes of dead cells, no end walls, lignin in the walls', 'Living cells with sieve plates (pores in end walls), companion cells alongside'],
    ['Why it suits the job', 'Water flows through without obstruction; strong walls do not collapse', 'Sugar solution passes from cell to cell; can move in either direction'],
  ];
  rows.forEach(([h, a, b], i) => {
    const y = 126 + i * 96;
    o.push(t(40, y + 14, h, { size: 15, weight: 700, fill: C.muted }));
    o.push(box(40, y + 22, 420, 66, '#dbe6f3', C.blue, a, 46, { size: 15 }, 19));
    o.push(box(480, y + 22, 380, 66, '#f3d9c8', C.rust, b, 42, { size: 15 }, 19));
  });
  return fin(o, 530, [
    'Flowering plants have separate transport systems: xylem for water, phloem for sugar.',
    'Only translocation can move material both up and down the plant.',
    ['Do not mix up the cargo: xylem carries water and mineral ions; phloem carries sugars.', { fill: C.tealDark }],
  ], 'Xylem and phloem compared');
}

export const figures = [
  { name: '01-co2-route-into-leaf', after: '## The route of a carbon dioxide molecule into a leaf', svg: route(),
    alt: 'Schematic leaf cross-section with a stoma between two guard cells, an arrow for carbon dioxide entering and one for oxygen leaving, and a five-step route from outside air to a chloroplast.',
    caption: 'The route of a carbon dioxide molecule into a leaf (schematic).' },
  { name: '02-guard-cells', after: '## Stomata and guard cells: a balancing act', svg: guard(),
    alt: 'Two schematic stomata seen from above: open when the plant has plenty of water, closed when water is lost faster than it is replaced.',
    caption: 'Guard cells open and close the stoma (schematic).' },
  { name: '03-leaf-water-loss', after: '## Where is water lost? An experiment', svg: loss(),
    alt: 'Bar chart of percentage mass lost by four leaves in 24 hours: 35 % with no jelly, 32 % upper covered, 5.7 % lower covered, 1.3 % both covered.',
    caption: 'Percentage mass lost by four leaves in 24 hours (the lesson’s invented data).' },
  { name: '04-xylem-phloem', after: '## Two transport systems', svg: pair(),
    alt: 'Comparison of xylem and phloem: what each carries, direction, cell structure and how the structure suits the function.',
    caption: 'Xylem and phloem compared.' },
];
