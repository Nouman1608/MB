// Figures for OxfordAQA IGCSE Biology 9201, Breathing. Numbers are the lesson's own.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-breathing';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };

// ---------- 1. Inhale and exhale ----------
function chain() {
  const o = [];
  const cols = [
    ['Inhaling', 40, C.tealLight, C.tealDark, ['Intercostal muscles contract: ribcage up and out', 'Diaphragm muscles contract: diaphragm flattens', 'Thorax volume increases', 'Pressure falls below atmospheric', 'Air enters the lungs']],
    ['Exhaling', 470, '#f3d9c8', C.rust, ['Intercostal muscles relax: ribcage moves down', 'Diaphragm muscles relax: returns to a dome', 'Thorax volume decreases', 'Pressure rises', 'Air leaves the lungs']],
  ];
  cols.forEach(([h, x, fill, edge, steps]) => {
    o.push(t(x + 195, 112, h, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    steps.forEach((s, i) => {
      const y = 126 + i * 76;
      o.push(box(x, y, 390, 56, fill, edge, s, 50, { weight: i === 4 ? 700 : 400 }));
      if (i < 4) o.push(arrow(x + 195, y + 58, x + 195, y + 74, { w: 2.5, color: edge, marker: h === 'Inhaling' ? 'ahT' : 'ahR' }));
    });
  });
  return fin(o, 520, [
    'Full-mark order: muscles, then volume, then pressure, then air movement.',
    'Gases move from higher pressure to lower pressure.',
    ['Missing out the pressure step is the commonest reason for losing the mark.', { fill: C.tealDark }],
  ], 'Breathing in and breathing out: the chain of events');
}

// ---------- 2. Bell jar ----------
function belljar() {
  const o = [];
  o.push(path('M190,120 L190,150 L110,170 L110,330 L310,330 L310,170 L230,150 L230,120', { fill: '#eef5f4', stroke: C.tealDark, w: 4 }));
  o.push(line(210, 90, 210, 200, C.ink, 5));
  o.push(line(210, 200, 160, 240, C.ink, 5));
  o.push(line(210, 200, 260, 240, C.ink, 5));
  [[160, 270], [260, 270]].forEach(([x, y]) => o.push(`<ellipse cx="${x}" cy="${y}" rx="30" ry="38" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3.5"/>`));
  o.push(line(100, 330, 320, 330, C.rust, 8));
  o.push(line(210, 336, 210, 366, C.ink, 3));
  o.push(arrow(210, 366, 210, 400, { w: 3, color: C.rust, marker: 'ahR' }));
  o.push(t(230, 392, 'pulled down', { size: 15, fill: C.rust, weight: 700 }));
  o.push(t(210, 436, 'Schematic drawing, not to scale', { size: 14, anchor: 'middle', fill: C.muted, italic: true }));
  const L = [
    [226, 'Bell jar', 'thorax', 310, 230],
    [150, 'Y-shaped tube', 'trachea and bronchi', 213, 135],
    [300, 'Two balloons', 'lungs', 290, 280],
    [376, 'Rubber sheet', 'diaphragm', 320, 330],
  ];
  L.forEach(([y, a, b, px, py]) => {
    o.push(rect(440, y - 28, 420, 56, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(t(456, y + 6, a, { size: 17, weight: 700 }));
    o.push(t(650, y + 6, '= ' + b, { size: 17, fill: C.tealDark, weight: 700 }));
    o.push(arrow(438, y, px + 8, py, { w: 2, color: C.muted }));
  });
  o.push(t(440, 440, 'Sheet pulled down: volume up, pressure down,', { size: 15, fill: C.ink, weight: 700 }));
  o.push(t(440, 460, 'air flows in, balloons inflate', { size: 15, fill: C.ink, weight: 700 }));
  return fin(o, 485, [
    'The model shows inhalation: pulling the sheet down increases the volume in the jar.',
    'Limit 1: the jar is rigid, so it cannot show the ribcage moving up and out.',
    ['Limit 2: the sheet is pulled by hand; the real diaphragm flattens by muscle contraction.', { fill: C.tealDark }],
  ], 'The bell-jar model of the thorax');
}

// ---------- 3. Alveoli surface area ----------
function alveoli() {
  const o = [];
  o.push(t(230, 112, 'One sphere', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(`<circle cx="230" cy="215" r="70" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="4"/>`);
  o.push(t(230, 220, 'radius 1 cm', { size: 15, anchor: 'middle' }));
  o.push(t(670, 112, '1000 tiny spheres', { size: 20, weight: 700, anchor: 'middle' }));
  const pts = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) pts.push([560 + c * 55 + (r % 2) * 14, 160 + r * 40]);
  pts.forEach(([x, y]) => o.push(`<circle cx="${x}" cy="${y}" r="18" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3"/>`));
  o.push(t(670, 324, 'each radius 0.1 cm (a few drawn)', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 215, '=', { size: 36, weight: 700, anchor: 'middle' }));
  o.push(t(450, 240, 'same volume', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 366, 'Surface area for diffusion (area of a sphere = 4πr²)', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(40, 404, 'One large', { size: 16 }));
  o.push(rect(150, 384, 12.6 * 5, 28, C.mustard, C.ink, 2.5, 4));
  o.push(t(150 + 63 + 12, 405, '12.6 cm²', { size: 16, weight: 700 }));
  o.push(t(40, 450, '1000 small', { size: 16 }));
  o.push(rect(150, 430, 126 * 5, 28, C.tealDark, C.ink, 2.5, 4));
  o.push(t(150 + 630 + 12, 451, '126 cm²', { size: 16, weight: 700 }));
  return fin(o, 486, [
    'Dividing the same volume into many small sacs gives about ten times the surface area.',
    'The lungs contain a vast number of tiny alveoli, so the area for diffusion is very large.',
    ['A rich capillary network keeps oxygen lower and carbon dioxide higher in the blood.', { fill: C.tealDark }],
  ], 'Why many small alveoli beat one large sac');
}

// ---------- 4. Ventilators ----------
function vent() {
  const o = [];
  o.push(t(240, 108, 'Negative pressure', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(660, 108, 'Positive pressure', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  const rows = [
    ['What it does', 'Draws air into the lungs', 'Forces air into the lungs'],
    ['Where the pressure changes', 'Around the outside of the chest, sealed in a chamber', 'In the air delivered to the airway'],
    ['Pressure change', 'Chamber pressure lowered: chest expands, lung pressure falls below atmospheric', 'Air supplied above atmospheric pressure'],
    ['Like normal breathing?', 'Yes: most like inhalation, lowered pressure draws air in', 'No: air is pushed, not drawn'],
  ];
  rows.forEach(([h, a, b], i) => {
    const y = 122 + i * 92;
    o.push(t(40, y + 20, h, { size: 15, weight: 700, fill: C.muted }));
    o.push(box(40, y + 28, 400, 56, C.tealLight, C.tealDark, a, 46, { size: 15 }, 19));
    o.push(box(460, y + 28, 400, 56, '#f3d9c8', C.rust, b, 46, { size: 15 }, 19));
  });
  return fin(o, 500, [
    'Used when spontaneous breathing stops through disease or injury.',
    'In both types air still moves from higher to lower pressure.',
    ['Negative draws air in; positive forces it in. Do not mix them up.', { fill: C.tealDark }],
  ], 'Mechanical ventilators compared');
}

export const figures = [
  { name: '01-inhale-exhale-chain', after: '## Volume and pressure: the core idea', svg: chain(),
    alt: 'Two columns of five linked boxes: inhaling (muscles contract, thorax volume increases, pressure falls, air enters) and exhaling (muscles relax, volume decreases, pressure rises, air leaves).',
    caption: 'The order for describing breathing: muscles, volume, pressure, air movement.' },
  { name: '02-bell-jar', after: '## The bell-jar model', svg: belljar(),
    alt: 'Schematic bell jar with a Y-shaped tube, two balloons and a rubber sheet pulled down, labelled as thorax, trachea and bronchi, lungs and diaphragm.',
    caption: 'The bell-jar model and what each part represents.' },
  { name: '03-alveoli-surface-area', after: '## Alveoli: surface area and blood supply', svg: alveoli(),
    alt: 'One sphere of radius 1 cm beside 1000 spheres of radius 0.1 cm with the same total volume, and bars showing surface areas of 12.6 and 126 square centimetres.',
    caption: 'Many small sacs give about ten times the surface area (the lesson’s worked example).' },
  { name: '04-ventilators', after: '## Mechanical ventilators (B)', svg: vent(),
    alt: 'Comparison of negative and positive pressure ventilators: what each does, where the pressure changes and whether it resembles normal breathing.',
    caption: 'Negative and positive pressure ventilators compared.' },
];
