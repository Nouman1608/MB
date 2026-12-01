// Figures for OxfordAQA IGCSE Psychology 9218, Studies of bystander behaviour. Numbers are the lesson's own.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-psychology-9218-bystander-studies';
const W = 900;

function results() {
  const o = [];
  // Panel A: smoke study, percentages
  o.push(t(50, 112, 'Latané and Darley (1968): smoke study', { size: 18, weight: 700 }));
  o.push(t(50, 134, 'Reported the smoke', { size: 14, fill: C.muted }));
  const smoke = [
    ['Alone', '75% of participants', 75, C.cream, C.olive],
    ['With two passive confederates', '10% of participants', 10, '#f3d9c8', C.rust],
    ['Three naive participants', 'in 38% of groups, someone reported', 38, C.tealLight, C.tealDark],
  ];
  smoke.forEach(([lab, sub, v, fill, edge], i) => {
    const y = 150 + i * 58;
    o.push(t(50, y + 18, lab, { size: 15, weight: 700 }));
    o.push(t(50, y + 38, sub, { size: 13, fill: C.muted }));
    o.push(rect(340, y, v * 6, 40, fill, edge, 3, 5));
    o.push(t(340 + v * 6 + 12, y + 28, `${v}%`, { size: 20, weight: 700, fill: edge }));
  });
  // Panel B: subway study, trials with spontaneous help
  const by = 150 + 3 * 58 + 34;
  o.push(t(50, by, 'Piliavin (1969): subway study', { size: 18, weight: 700 }));
  o.push(t(50, by + 22, 'Trials in which the victim received spontaneous help', { size: 14, fill: C.muted }));
  const sub = [
    ['Cane victim', '62 of 65 trials', 62, 65, C.tealLight, C.tealDark],
    ['Drunk victim', '19 of 38 trials', 19, 38, '#f3d9c8', C.rust],
  ];
  sub.forEach(([lab, txt, v, tot, fill, edge], i) => {
    const y = by + 38 + i * 58;
    const sc = 5; // full width = all trials
    const frac = v / tot;
    o.push(t(50, y + 18, lab, { size: 15, weight: 700 }));
    o.push(rect(340, y, 100 * sc * frac, 40, fill, edge, 3, 5));
    o.push(rect(340, y, 100 * sc, 40, 'none', C.panelEdge, 2, 5));
    o.push(t(340 + 100 * sc * frac - 12, y + 28, txt, { size: 17, weight: 700, fill: edge, anchor: 'end' }));
  });
  const ny = by + 38 + 2 * 58 + 8;
  const n = note(50, ny, 800, [
    'Smoke: passive others made people misread the smoke (pluralistic ignorance).',
    'Subway: higher cost of helping a drunk victim meant less help.',
    ['Subway: larger groups did not help less, because the emergency was unambiguous.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 40, 'Two key results on bystander behaviour', o.join('\n'));
}

export const figures = [
  {
    name: '01-key-results',
    after: '## Comparing the three studies',
    svg: results(),
    alt: 'Two bar charts. In the smoke study 75 percent of participants alone reported the smoke, 10 percent with two passive confederates, and in 38 percent of three-participant groups someone reported it. In the subway study the cane victim received spontaneous help in 62 of 65 trials and the drunk victim in 19 of 38.',
    caption: 'Latané and Darley’s smoke study and Piliavin’s subway study: the headline results.',
  },
];
