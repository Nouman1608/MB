// Figures for Edexcel IGCSE Biology 4BI1, Level of organisation (2.1). Facts are the lesson's own.
import { C, svg, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-igcse-biology-4bi1-level-of-organisation';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
// block of text vertically centred on cy
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, o, lh); };

const LEVELS = {
  System: ['#f3d9c8', C.rust], Organ: ['#dfe9f6', C.blue], Tissue: [C.cream, C.olive], Cell: [C.tealLight, C.tealDark], Organelle: ['#e2efd5', '#3f6b2a'],
};

// Ladder: rows from top (highest level) to bottom, each [level, text, key?].
function ladder(rows, y0, textWrap) {
  const o = [];
  const h = 74, gap = 10;
  const bottom = y0 + rows.length * (h + gap) - gap;
  o.push(arrow(60, bottom, 60, y0, { w: 4 }));
  o.push(`<text transform="translate(34 ${(y0 + bottom) / 2}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="700" fill="${C.muted}">increasing level of organisation</text>`);
  rows.forEach(([lv, text, key], i) => {
    const y = y0 + i * (h + gap);
    const [fill, edge] = LEVELS[lv];
    o.push(rect(90, y, 150, h, fill, edge, 3.5, 12));
    o.push(t(165, y + h / 2 + 7, lv, { size: 21, weight: 700, anchor: 'middle', fill: edge }));
    o.push(rect(250, y, key ? 440 : 610, h, '#ffffff', edge, 2.5, 12));
    o.push(cblock(key ? 470 : 555, y + h / 2, text, textWrap, { size: 15, anchor: 'middle' }, 19));
    if (key) {
      o.push(rect(700, y, 160, h, fill, edge, 2.5, 12));
      o.push(cblock(780, y + h / 2, key, 14, { size: 16, weight: 700, anchor: 'middle', fill: edge }, 20));
    }
  });
  return { s: o.join('\n'), bottom };
}

// ---------- 1. The five levels defined ----------
function levels() {
  const l = ladder([
    ['System', 'A group of organs that work together to carry out a particular function', 'organs together'],
    ['Organ', 'A structure made of several different tissues that work together to carry out a particular function', 'different tissues'],
    ['Tissue', 'A group of similar cells that work together to carry out a particular function', 'similar cells'],
    ['Cell', 'The basic structural and functional unit of a living organism', 'basic unit'],
    ['Organelle', 'A structure inside a cell that carries out a particular function', 'inside a cell'],
  ], 110, 56);
  const n = note(40, l.bottom + 30, 820, [
    'Two words separate the middle levels: similar (tissue) and different (organ).',
    'If you can name two tissues in a structure, it is an organ.',
    ['Definitions are marked almost word for word, so learn them exactly.', { fill: C.tealDark }],
  ]);
  return svg(W, l.bottom + 30 + n.height + 40, 'The five levels of organisation', l.s + n.svg);
}

// ---------- 2. Small intestine ----------
function intestine() {
  const l = ladder([
    ['System', 'The digestive system: mouth, oesophagus, stomach, small intestine, large intestine, with the liver and pancreas'],
    ['Organ', 'The small intestine itself'],
    ['Tissue', 'Epithelium lining the villi; smooth muscle in the wall; blood, flowing in capillaries'],
    ['Cell', 'Epithelial cell with microvilli'],
    ['Organelle', 'Mitochondria in the epithelial cells, releasing energy for active transport'],
  ], 110, 66);
  const n = note(40, l.bottom + 30, 820, [
    'Blood is a tissue: cells (red, white, platelets) in plasma, working together.',
    'It transports substances and defends the body.',
    ['Calling blood an organ, or “a liquid”, loses the mark.', { fill: C.tealDark }],
  ]);
  return svg(W, l.bottom + 30 + n.height + 40, 'The small intestine, level by level', l.s + n.svg);
}

// ---------- 3. Leaf cross-section ----------
function leaf() {
  const o = [];
  const L = 280, R = 640, N = 9, cw = (R - L) / N;
  o.push(rect(L, 175, R - L, 190, '#f1f6e6', C.ink, 0, 0));
  o.push(rect(L, 150, R - L, 25, '#d8ebd0', '#3f6b2a', 3, 3));
  for (let i = 0; i < N; i++) {
    const x = L + i * cw;
    o.push(rect(x + 2, 177, cw - 4, 88, '#cfe6bd', '#3f6b2a', 2, 8));
    [[10, 20], [26, 36], [12, 52], [28, 70]].forEach(([dx, dy]) => o.push(`<circle cx="${x + dx + 2}" cy="${177 + dy}" r="4.5" fill="#2f7d32"/>`));
  }
  [[315, 290], [375, 340], [450, 285], [520, 300], [590, 290], [460, 345], [545, 345], [615, 340], [330, 342]].forEach(([cx, cy]) =>
    o.push(`<ellipse cx="${cx}" cy="${cy}" rx="27" ry="21" fill="#dcebc9" stroke="#3f6b2a" stroke-width="2"/>`));
  o.push(`<circle cx="415" cy="312" r="36" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(`<circle cx="402" cy="312" r="15" fill="#dfe9f6" stroke="${C.blue}" stroke-width="3"/>`);
  o.push(`<circle cx="434" cy="314" r="12" fill="${C.cream}" stroke="${C.olive}" stroke-width="3"/>`);
  o.push(rect(L, 365, 255, 25, '#d8ebd0', '#3f6b2a', 3, 3));
  o.push(`<ellipse cx="550" cy="377" rx="15" ry="13" fill="#9fcf8a" stroke="#3f6b2a" stroke-width="3"/>`);
  o.push(`<ellipse cx="580" cy="377" rx="15" ry="13" fill="#9fcf8a" stroke="#3f6b2a" stroke-width="3"/>`);
  o.push(rect(595, 365, R - 595, 25, '#d8ebd0', '#3f6b2a', 3, 3));
  o.push(t(460, 128, 'Cross-section of a leaf', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const G = '#3f6b2a';
  const right = [
    [150, 'Upper epidermis', 'thin and transparent: lets light through', [R - 12, 162], G],
    [220, 'Palisade mesophyll', 'column cells full of chloroplasts: most photosynthesis', [R - 20, 225], G],
    [300, 'Spongy mesophyll', 'loosely packed, air spaces for gas exchange', [R - 35, 295], G],
    [370, 'Phloem', 'carries sucrose and amino acids away', [446, 318], C.olive],
    [440, 'Lower epidermis, stomata', 'guard cells open and close the stomata', [592, 380], G],
  ];
  right.forEach(([y, h, d, [tx, ty], col]) => {
    o.push(t(670, y, h, { size: 16, weight: 700, fill: col }));
    o.push(lines(670, y + 19, wrap(d, 26), { size: 14 }, 17));
    o.push(line(664, y - 5, tx, ty, C.muted, 2));
    o.push(`<circle cx="${tx}" cy="${ty}" r="4" fill="${C.ink}"/>`);
  });
  o.push(t(40, 330, 'Xylem', { size: 16, weight: 700, fill: C.blue }));
  o.push(lines(40, 349, wrap('carries water and mineral ions into the leaf', 26), { size: 14 }, 17));
  o.push(line(236, 325, 398, 314, C.muted, 2));
  o.push(`<circle cx="398" cy="314" r="4" fill="${C.ink}"/>`);
  const n = note(40, 520, 820, [
    'The leaf is an organ: several different tissues working together for photosynthesis.',
    'Chloroplasts are the organelles that absorb light energy.',
    ['Xylem and phloem are tissues inside the leaf, never organs.', { fill: C.tealDark }],
  ]);
  return svg(W, 520 + n.height + 40, 'Tissues of the leaf', o.join('\n') + n.svg);
}

// ---------- 4. Which level is it? ----------
function sorter() {
  const o = [];
  const qs = [
    ['Could it exist inside a single cell?', 'Organelle', 'nucleus, ribosome, mitochondrion, chloroplast, vacuole'],
    ['Is it one cell?', 'Cell', 'red blood cell, sperm cell, root hair cell, guard cell'],
    ['Is it many cells of one type?', 'Tissue', 'blood, xylem, phloem, muscle, epithelium'],
    ['Can you name two or more tissues in it?', 'Organ', 'skin, heart, eye, leaf, stem, root, flower'],
    ['Is it a set of organs?', 'System', 'circulatory, nervous, digestive, breathing'],
  ];
  qs.forEach(([q, lv, ex], i) => {
    const y = 110 + i * 88;
    const [fill, edge] = LEVELS[lv];
    o.push(rect(40, y, 340, 62, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(cblock(210, y + 31, q, 34, { size: 16, weight: 700, anchor: 'middle' }, 20));
    o.push(arrow(384, y + 31, 436, y + 31, { w: 3, color: edge, marker: lv === 'Tissue' ? 'ahO' : lv === 'Organ' ? 'ah' : 'ahT' }));
    o.push(t(410, y + 22, 'yes', { size: 13, weight: 700, anchor: 'middle', fill: C.muted }));
    o.push(rect(440, y, 420, 62, fill, edge, 3, 12));
    o.push(t(455, y + 27, lv, { size: 19, weight: 700, fill: edge }));
    o.push(t(455, y + 50, ex, { size: 14 }));
    if (i < qs.length - 1) {
      o.push(arrow(210, y + 64, 210, y + 86, { w: 2.5, color: C.muted }));
      o.push(t(222, y + 82, 'no', { size: 13, weight: 700, fill: C.muted }));
    }
  });
  const n = note(40, 560, 820, [
    'Ask the questions in order, starting with the smallest level.',
    'Skin, heart, eye and the leaf are organs: each holds several different tissues.',
    ['Blood is a tissue; xylem and phloem are tissues; a single red blood cell is a cell.', { fill: C.tealDark }],
  ]);
  return svg(W, 560 + n.height + 40, 'Which level of organisation is it?', o.join('\n') + n.svg);
}

export const figures = [
  { name: '01-five-levels', after: '## The five levels, defined precisely', svg: levels(),
    alt: 'Ladder of five levels from organelle at the bottom to system at the top, each with its definition and key word.',
    caption: 'The five levels of organisation, with the exact definitions and key words.' },
  { name: '02-small-intestine', after: '## Taking an animal organ apart: the small intestine', svg: intestine(),
    alt: 'Ladder showing mitochondria, epithelial cell, three tissues, the small intestine and the digestive system.',
    caption: 'The small intestine taken apart level by level.' },
  { name: '03-leaf-tissues', after: '## Taking a plant organ apart: the leaf', svg: leaf(),
    alt: 'Cross-section of a leaf labelling upper epidermis, palisade mesophyll, spongy mesophyll, xylem, phloem, lower epidermis and a stoma with guard cells.',
    caption: 'The tissues that make the leaf an organ.' },
  { name: '04-which-level', after: '## Structures students most often misplace', svg: sorter(),
    alt: 'Chain of five questions that sorts a structure into organelle, cell, tissue, organ or system, with examples.',
    caption: 'Five questions, in order, to place any structure at its level.' },
];
