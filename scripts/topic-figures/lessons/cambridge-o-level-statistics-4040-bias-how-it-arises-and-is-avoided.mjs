// Figures for Cambridge O Level Statistics (4040), Bias: how it arises and is avoided (1.3).
// Schematic, no data values: chance scatter against a systematic shift, as the lesson describes.
import { C, svg, t } from '../style.mjs';
import { dash, line, dot, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-statistics-4040-bias-how-it-arises-and-is-avoided';
const W = 900;

function biasVar() {
  const o = [];
  const rows = [
    ['Random sample, small', 'estimates scatter on both sides of the true value', [330, 500, 395, 560, 355, 470], C.blue, 'Sampling variation (chance)'],
    ['Random sample, larger', 'the scatter shrinks but stays centred on the true value', [412, 430, 448, 490, 478, 460], C.tealDark, 'Variation falls as the sample grows'],
    ['Biased method, larger sample', 'tight, but the whole cluster sits away from the truth', [590, 604, 620, 636, 650, 666], C.rust, 'Bias: a bigger sample does not move it back'],
  ];
  const tx = 450;
  o.push(t(tx, 128, 'true value of the population (dashed)', { size: 16, weight: 700, anchor: 'middle' }));
  rows.forEach(([name, sub, xs, col, verdict], i) => {
    const y = 160 + i * 150;
    o.push(t(60, y + 12, name, { size: 19, weight: 700, fill: col }));
    o.push(t(60, y + 36, sub, { size: 15, fill: C.muted }));
    o.push(line(60, y + 92, 840, y + 92, C.ink, 3));
    xs.forEach((x, j) => o.push(dot(x, y + 92 + (j % 2 ? -20 : 0), col, 9)));
    o.push(dash(tx, y + 50, tx, y + 112, C.ink, 3));
    o.push(t(840, y + 134, verdict, { size: 15, weight: 700, anchor: 'end', fill: col }));
  });
  o.push(t(450, 636, 'each dot is the result of one survey', { size: 15, fill: C.muted, anchor: 'middle', italic: true }));
  const n = note(60, 660, 780, [
    'Sampling variation is chance. A larger sample shrinks it.',
    ['Bias is systematic: the method pushes results one way. Change the method.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 660 + n.height + 40, 'Bias is not sampling variation', o.join('\n'));
}

export const figures = [
  { name: '01-bias-versus-variation', after: '## What bias is', svg: biasVar(),
    alt: 'Three number lines with a dashed vertical line marking the true value. Small random samples give results scattered widely on both sides of the true value. Larger random samples give results scattered less, still centred on the true value. A biased method with a large sample gives a tight cluster of results that sits well to the right of the true value.',
    caption: 'Chance variation shrinks as the sample grows; bias does not, because the method pushes every result the same way.' },
];
