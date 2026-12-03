// Figures for AQA A-level Psychology 7182, Social influence. Numbers are the lesson's own.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-psychology-7182-social-influence';
const W = 900;

// horizontal bars. rows: [label, sub, value, fill, edge]
function hbars(o, rows, y0, { x0 = 330, scale = 7, rowH = 56 } = {}) {
  rows.forEach(([lab, sub, v, fill, edge], i) => {
    const y = y0 + i * rowH;
    o.push(t(50, y + (sub ? 20 : 27), lab, { size: 16, weight: 700 }));
    if (sub) o.push(t(50, y + 38, sub, { size: 13, fill: C.muted }));
    o.push(rect(x0, y, v * scale, 40, fill, edge, 3, 5));
    o.push(t(x0 + v * scale + 12, y + 28, `${v}%`, { size: 20, weight: 700, fill: edge }));
  });
}

// ---------- 1. Asch ----------
function asch() {
  const o = [];
  o.push(t(450, 116, 'Conformity to the wrong answer in Asch’s variations', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  hbars(o, [
    ['Group of three', 'confederates give the same wrong answer', 31.8, C.cream, C.olive],
    ['One dissenter', 'gives the right answer: unanimity broken', 5.5, C.tealLight, C.tealDark],
  ], 140, { scale: 15, x0: 330, rowH: 60 });
  const n = note(50, 290, 800, [
    'Group size: one confederate gave very low conformity; three gave about 31.8%.',
    'Unanimity: one dissenter cut conformity to about 5.5%, freeing the participant to act independently.',
    'Task difficulty: more similar lines increased conformity, because others seem a better guide (ISI).',
    ['Evaluate: controlled but artificial; Perrin and Spencer (1980) found far less conformity.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 290 + n.height + 40, 'Asch: group size and unanimity', o.join('\n'));
}

// ---------- 2. Milgram variations ----------
function milgram() {
  const o = [];
  const rowH = 54, y0 = 132;
  o.push(t(450, 108, 'Percentage of participants obeying to 450 V', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  hbars(o, [
    ['Baseline study (1963)', '40 male participants', 65, C.cream, C.olive],
    ['Location: run-down office', 'Bridgeport, not Yale', 47.5, C.tealLight, C.tealDark],
    ['Proximity: learner in same room', '', 40, C.tealLight, C.tealDark],
    ['Touch proximity', 'participant forced learner’s hand', 30, C.tealLight, C.tealDark],
    ['Orders by telephone', '', 20.5, C.tealLight, C.tealDark],
    ['Uniform: member of the public', 'no lab coat', 20, C.tealLight, C.tealDark],
    ['Two confederates refuse', 'social support', 10, '#f3d9c8', C.rust],
  ], y0, { scale: 7.5, x0: 340, rowH });
  const ny = y0 + 7 * rowH + 10;
  const n = note(50, ny, 800, [
    'Obedience falls when authority seems less legitimate or the victim feels closer.',
    'Support: Hofling et al. (1966): 21 of 22 nurses prepared to follow a telephoned order.',
    ['Evaluate: deception and distress; were the shocks believed (Orne and Holland)?', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 40, 'Milgram’s variations and social support', o.join('\n'));
}

// ---------- 3. Resistance ----------
function resistance() {
  const o = [];
  o.push(t(450, 116, 'Refusing to continue to the highest shock level (Holland, 1967)', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  hbars(o, [
    ['Internal locus of control', 'outcomes depend on my actions', 37, C.tealLight, C.tealDark],
    ['External locus of control', 'luck or powerful others decide', 23, C.cream, C.olive],
  ], 140, { scale: 12, x0: 330, rowH: 60 });
  const n = note(50, 290, 800, [
    'Locus of control (Rotter, 1966): internals take personal responsibility.',
    'Social support: others who resist show it is possible and share the risk.',
    'In Milgram’s study, when two confederate teachers refused, obedience fell to 10%.',
    ['A dissenter in Asch’s studies also reduced conformity.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 290 + n.height + 40, 'Resisting social influence', o.join('\n'));
}

// ---------- 4. Minority influence ----------
function minority() {
  const o = [];
  o.push(t(450, 116, 'Moscovici et al. (1969): “green” answers to blue slides', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  hbars(o, [
    ['Consistent minority', 'said “green” on every trial', 8.42, C.tealLight, C.tealDark],
    ['Inconsistent minority', '', 1.25, C.cream, C.olive],
  ], 140, { scale: 55, x0: 330, rowH: 60 });
  const cards = [['Consistency', 'Same view over time and', 'among members'], ['Commitment', 'Personal sacrifice shows', 'belief (augmentation)'], ['Flexibility', 'Appropriate compromise,', 'not rigid repetition']];
  cards.forEach(([h, a, b], i) => {
    const x = 50 + i * 275;
    o.push(rect(x, 260, 250, 90, C.tealLight, C.tealDark, 3, 14));
    o.push(t(x + 125, 292, h, { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(x + 125, 318, a, { size: 14, anchor: 'middle' }));
    o.push(t(x + 125, 336, b, { size: 14, anchor: 'middle' }));
  });
  const n = note(50, 380, 800, [
    'A minority can change a majority’s view, usually through internalisation.',
    'Evaluate: naming slide colours is artificial and the effect was small in absolute terms.',
    ['Real minorities, such as campaigners, face hostility and power differences.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 380 + n.height + 40, 'Minority influence', o.join('\n'));
}

export const figures = [
  { name: '01-asch-variables', after: '## Asch\'s variables', svg: asch(),
    alt: 'Bar chart of conformity in Asch\'s variations: about 31.8 percent with a group of three confederates and about 5.5 percent when one dissenter gave the right answer.',
    caption: 'Asch: group size and a dissenter.' },
  { name: '02-milgram-variations', after: '### Milgram\'s situational variables', svg: milgram(),
    alt: 'Bar chart of obedience to 450 volts: baseline 65 percent, new location 47.5, learner in same room 40, touch proximity 30, telephone orders 20.5, ordinary member of the public 20, and 10 percent when two confederates refused.',
    caption: 'Obedience in Milgram\'s baseline and variations.' },
  { name: '03-resistance', after: '## Resistance to social influence', svg: resistance(),
    alt: 'Bar chart from Holland (1967): 37 percent of people with an internal locus of control refused to continue to the highest shock level, compared with 23 percent of those with an external locus.',
    caption: 'Locus of control and refusal in a Milgram-type procedure.' },
  { name: '04-minority-influence', after: '## Minority influence', svg: minority(),
    alt: 'Bar chart from Moscovici: a consistent minority produced green answers on 8.42 percent of trials against 1.25 percent for an inconsistent minority, with the three features of minority influence: consistency, commitment and flexibility.',
    caption: 'Consistency makes a minority more influential.' },
];
