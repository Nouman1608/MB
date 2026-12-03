// Figures for OxfordAQA International GCSE Geography 9230, Tectonic hazards (3.1.1.2).
// Facts are the lesson's own margin table and examples (Mid-Atlantic Ridge, Iceland; Nazca beneath South American plate, Japan; San Andreas Fault).
import { C, svg, t, arrow, path } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { wt } from './oxfordaqa-igcse-geography-9230-helpers.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-tectonic-hazards';
const W = 900;
const poly = (pts, fill) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
const MAGMA = '#d9622b';

function margins() {
  const o = [];
  const cols = [
    ['Constructive', 'Plates move apart', ['Earthquakes: frequent but small, shallow', 'Volcanoes: frequent, gentle, runny lava', 'Examples: Mid-Atlantic Ridge, Iceland'], C.tealDark],
    ['Destructive', 'Plates move together (subduction)', ['Earthquakes: powerful, shallow to deep', 'Volcanoes: explosive composite volcanoes', 'Examples: Nazca and South American plates, Japan'], C.rust],
    ['Conservative', 'Plates slide past each other', ['Earthquakes: can be very strong, shallow', 'Volcanoes: none', 'Example: San Andreas Fault'], C.olive],
  ];
  cols.forEach(([h, mv, facts, col], i) => {
    const X = 30 + i * 285, w = 270;
    o.push(rect(X, 100, w, 215, '#eef3f6', col, 3, 14));
    if (i === 0) {
      o.push(poly([[X + 14, 215], [X + 112, 215], [X + 112, 300], [X + 14, 300]], C.rock));
      o.push(poly([[X + 158, 215], [X + 256, 215], [X + 256, 300], [X + 158, 300]], C.rock));
      o.push(poly([[X + 112, 215], [X + 158, 215], [X + 158, 300], [X + 112, 300]], MAGMA));
      o.push(poly([[X + 95, 215], [X + 135, 180], [X + 175, 215]], C.rockDark));
      o.push(arrow(X + 90, 262, X + 38, 262, { color: C.ink, w: 4 }), arrow(X + 180, 262, X + 232, 262, { color: C.ink, w: 4 }));
      o.push(t(X + 135, 165, 'Gentle shield volcano', { size: 13, anchor: 'middle', weight: 700 }));
      o.push(t(X + 135, 283, 'magma rises', { size: 12, anchor: 'middle', fill: '#ffffff', weight: 700 }));
    } else if (i === 1) {
      o.push(poly([[X + 130, 195], [X + 256, 195], [X + 256, 300], [X + 200, 300], [X + 130, 240]], C.rock));
      o.push(poly([[X + 14, 240], [X + 130, 240], [X + 200, 300], [X + 14, 300]], C.rockDark));
      o.push(poly([[X + 190, 195], [X + 215, 148], [X + 240, 195]], C.rockDark));
      o.push(path(`M${X + 100},235 L${X + 130},245 L${X + 148},232`, { stroke: C.blue, w: 3 }));
      o.push(arrow(X + 40, 270, X + 100, 270, { color: '#ffffff', w: 4 }), arrow(X + 244, 255, X + 214, 255, { color: C.ink, w: 4 }));
      o.push(t(X + 128, 130, 'Composite volcano', { size: 13, anchor: 'middle', weight: 700 }));
      o.push(t(X + 40, 226, 'Ocean trench', { size: 12, weight: 700, fill: C.blue }));
      o.push(t(X + 40, 290, 'Oceanic plate sinks', { size: 12, weight: 700, fill: '#ffffff' }));
    } else {
      o.push(poly([[X + 14, 140], [X + 128, 140], [X + 128, 300], [X + 14, 300]], C.rock));
      o.push(poly([[X + 142, 140], [X + 256, 140], [X + 256, 300], [X + 142, 300]], C.rock));
      o.push(arrow(X + 71, 270, X + 71, 170, { color: C.ink, w: 4 }), arrow(X + 199, 170, X + 199, 270, { color: C.ink, w: 4 }));
      o.push(t(X + 135, 124, 'Seen from above: fault line between plates', { size: 12.5, anchor: 'middle', weight: 700 }));
    }
    o.push(t(X + w / 2, 345, h, { size: 22, weight: 700, anchor: 'middle', fill: col }));
    o.push(t(X + w / 2, 369, mv, { size: 14, weight: 700, anchor: 'middle' }));
    let y = 400;
    facts.forEach((f) => { const b = wt(X + 12, y, `• ${f}`, 34, { size: 14.5 }, 19); o.push(b.svg); y += b.height + 6; });
  });
  const n = note(30, 540, 840, [
    'Why earthquakes happen: plates stick, pressure builds, then they jerk free',
    ['and send out shock waves from the focus.', { weight: 700 }],
    ['Only constructive and destructive margins have volcanoes; conservative margins have none.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 540 + n.height + 40, 'The three types of plate margin', o.join('\n'));
}

export const figures = [
  { name: '01-three-plate-margins', after: '## Processes at plate margins', svg: margins(),
    alt: 'Three schematic panels: constructive margin with plates moving apart and a shield volcano, destructive margin with an oceanic plate sinking beneath a continental plate and a composite volcano, and conservative margin with plates sliding past each other and no volcanoes. Below each: earthquakes, volcanoes and examples.',
    caption: 'The three margins, their earthquakes and volcanoes, and the lesson’s examples (schematic).' },
];
