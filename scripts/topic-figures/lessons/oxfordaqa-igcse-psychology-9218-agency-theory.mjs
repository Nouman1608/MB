// Figures for OxfordAQA IGCSE Psychology 9218, Milgram's Agency theory. Numbers are the lesson's own.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-psychology-9218-agency-theory';
const W = 900;

function hbars(o, rows, y0, { x0 = 340, scale = 7, rowH = 56 } = {}) {
  rows.forEach(([lab, sub, v, fill, edge], i) => {
    const y = y0 + i * rowH;
    o.push(t(50, y + (sub ? 20 : 27), lab, { size: 16, weight: 700 }));
    if (sub) o.push(t(50, y + 38, sub, { size: 13, fill: C.muted }));
    o.push(rect(x0, y, v * scale, 40, fill, edge, 3, 5));
    o.push(t(x0 + v * scale + 12, y + 28, `${v}%`, { size: 20, weight: 700, fill: edge }));
  });
}

function variations() {
  const o = [];
  const rowH = 58, y0 = 132;
  o.push(t(450, 112, 'Percentage of participants obeying to 450 volts', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  hbars(o, [
    ['Baseline study (Yale)', 'learner in the next room', 65, C.cream, C.olive],
    ['Run-down office building', 'authority less legitimate', 47.5, C.tealLight, C.tealDark],
    ['Learner in the same room', 'proximity of the victim', 40, C.tealLight, C.tealDark],
    ['Touch proximity', 'teacher presses learner’s hand on plate', 30, C.tealLight, C.tealDark],
    ['Orders by telephone', 'proximity of the authority', 20.5, C.tealLight, C.tealDark],
    ['Ordinary person gives orders', 'authority less legitimate', 20, C.tealLight, C.tealDark],
  ], y0, { scale: 7, x0: 340, rowH });
  const ny = y0 + 6 * rowH + 14;
  const n = note(50, ny, 800, [
    'Less legitimate or more distant authority, or a closer victim: less obedience.',
    'Authority: location and ordinary person. Proximity: same room, touch, telephone.',
    ['Hofling (1966): 21 of 22 nurses prepared to follow a telephoned order.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 40, 'Milgram’s variations: the figures to learn', o.join('\n'));
}

export const figures = [
  {
    name: '01-milgram-variations',
    after: '## Culture',
    svg: variations(),
    alt: 'Horizontal bar chart of the percentage of participants obeying to 450 volts in Milgram variations: baseline 65 percent, run-down office 47.5, learner in the same room 40, touch proximity 30, orders by telephone 20.5, ordinary person giving orders 20.',
    caption: 'Obedience to 450 volts fell when the authority seemed less legitimate or more distant, or when the victim was closer.',
  },
];
