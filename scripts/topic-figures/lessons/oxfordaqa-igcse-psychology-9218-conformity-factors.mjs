// Figures for OxfordAQA IGCSE Psychology 9218, Conformity factors. Numbers are the lesson's own.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-psychology-9218-conformity-factors';
const W = 900;

function groupSize() {
  const o = [];
  o.push(t(450, 112, 'Approximate conformity on critical trials in Asch’s study', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const rows = [
    ['Asch baseline study', 'about 37% of critical trials', 37, C.cream, C.olive, '37%'],
    ['Variation: 1 confederate', 'majority of one', 3, C.tealLight, C.tealDark, '3%'],
    ['Variation: 2 confederates', 'majority of two', 13, C.tealLight, C.tealDark, '13%'],
    ['Variation: 3 confederates', 'little further increase after 3', 32, C.tealLight, C.tealDark, '32%'],
  ];
  rows.forEach(([lab, sub, v, fill, edge, txt], i) => {
    const y = 132 + i * 60;
    o.push(t(50, y + 20, lab, { size: 16, weight: 700 }));
    o.push(t(50, y + 38, sub, { size: 13, fill: C.muted }));
    o.push(rect(380, y, v * 12, 40, fill, edge, 3, 5));
    o.push(t(380 + v * 12 + 12, y + 28, txt, { size: 20, weight: 700, fill: edge }));
  });
  const ny = 132 + 4 * 60 + 14;
  const n = note(50, ny, 800, [
    'Why group size matters: a bigger unanimous majority raises normative pressure.',
    'Unanimity: one confederate giving the right answer cut conformity sharply.',
    'Anonymity: writing the answer privately cut conformity to about an eighth of trials.',
    ['Task difficulty: closer line lengths raised conformity (informational influence).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 40, 'Asch: group size and other variations', o.join('\n'));
}

export const figures = [
  {
    name: '01-asch-group-size',
    after: '## Social factor 1: group size',
    svg: groupSize(),
    alt: 'Bar chart of approximate conformity in Asch’s study: about 37 percent in the baseline, 3 percent with one confederate, 13 percent with two and 32 percent with three, with little further rise after three.',
    caption: 'Conformity rose with the size of the unanimous majority, with little further increase beyond three.',
  },
];
