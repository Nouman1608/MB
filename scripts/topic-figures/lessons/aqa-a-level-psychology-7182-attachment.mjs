// Figures for AQA A-level Psychology 7182, Attachment. Numbers are the lesson's own.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-psychology-7182-attachment';
const W = 900;

// ---------- 1. Strange Situation types ----------
function strange() {
  const o = [];
  const rows = [
    ['Secure', 'about two-thirds', 2 / 3, C.tealLight, C.tealDark, 'Explores using caregiver as a secure base; moderate distress; comforted quickly at reunion'],
    ['Insecure-avoidant', 'about a fifth', 1 / 5, C.cream, C.olive, 'Explores freely; little separation or stranger anxiety; little response at reunion'],
    ['Insecure-resistant', 'about an eighth', 1 / 8, '#f3d9c8', C.rust, 'Explores little; strong anxiety; seeks and resists contact at reunion'],
  ];
  o.push(t(50, 118, 'Share of Ainsworth’s sample (bar length to scale)', { size: 17, weight: 700, fill: C.muted }));
  rows.forEach(([name, lab, f, fill, edge, beh], i) => {
    const y = 140 + i * 110;
    o.push(t(50, y + 32, name, { size: 20, weight: 700, fill: edge }));
    const w = f * 480;
    o.push(rect(250, y, w, 50, fill, edge, 3, 6));
    o.push(t(250 + w + 14, y + 33, lab, { size: 19, weight: 700 }));
    o.push(t(250, y + 78, beh, { size: 15, fill: C.muted }));
  });
  const n = note(50, 480, 800, [
    'Infants aged roughly 12 to 18 months; eight episodes of about three minutes.',
    'Observers record proximity seeking, secure base, stranger and separation anxiety, and reunion.',
    ['Call it a controlled observation, not an experiment.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Ainsworth’s three attachment types', o.join('\n'));
}

// ---------- 2. Learning theory v Bowlby ----------
function explanations() {
  const o = [];
  o.push(rect(50, 110, 385, 330, C.cream, C.olive, 3.5, 16));
  o.push(t(242, 148, 'Learning theory', { size: 24, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(242, 172, 'Dollard and Miller (1950): “cupboard love”', { size: 15, anchor: 'middle', fill: C.muted }));
  const L = [
    ['Classical conditioning', 'Caregiver present at feeding becomes', 'a conditioned stimulus for pleasure'],
    ['Operant conditioning', 'Feeding reduces hunger (primary', 'reinforcer); caregiver is a secondary one'],
    ['Crying', 'Reinforced when it brings care', ''],
  ];
  L.forEach(([h, a, b], i) => {
    const y = 188 + i * 72;
    o.push(rect(70, y, 345, 64, '#ffffff', C.panelEdge, 2, 10));
    o.push(t(85, y + 24, h, { size: 16, weight: 700 }));
    o.push(t(85, y + 42, a, { size: 14 }));
    if (b) o.push(t(85, y + 57, b, { size: 14 }));
  });
  o.push(t(242, 428, 'Harlow’s monkeys: cloth mother, not food', { size: 14, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(rect(465, 110, 385, 330, C.tealLight, C.tealDark, 3.5, 16));
  o.push(t(657, 148, 'Bowlby’s monotropic theory', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(657, 172, '(1969): attachment is innate and adaptive', { size: 15, anchor: 'middle', fill: C.muted }));
  const R = [
    ['Monotropy', 'One attachment, usually to the mother, matters most'],
    ['Social releasers', 'Crying, cooing, smiling trigger caregiving'],
    ['Critical period', 'About the first two and a half years'],
    ['Internal working model', 'Template for later relationships'],
  ];
  R.forEach(([h, a], i) => {
    const y = 190 + i * 61;
    o.push(rect(485, y, 345, 52, '#ffffff', C.panelEdge, 2, 10));
    o.push(t(500, y + 22, h, { size: 16, weight: 700 }));
    o.push(t(500, y + 42, a, { size: 14 }));
  });
  const n = note(50, 470, 800, [
    'Learning theory says attachment follows feeding; Bowlby says it is innate.',
    'Harlow’s monkeys attached to the cloth mother, not the food source: this challenges learning theory.',
    ['Critical period is now often softened to a sensitive period.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Two explanations of attachment compared', o.join('\n'));
}

// ---------- 3. 44 thieves ----------
function thieves() {
  const o = [];
  const sc = 20, x0 = 250;
  const rows = [['Affectionless', 'psychopaths (14)', 12, 2], ['Other thieves', '(30)', 5, 25]];
  o.push(rect(250, 106, 22, 18, '#f3d9c8', C.rust, 2.5, 3));
  o.push(t(280, 122, 'Prolonged early separation', { size: 16, weight: 700 }));
  o.push(rect(530, 106, 22, 18, C.tealLight, C.tealDark, 2.5, 3));
  o.push(t(560, 122, 'No prolonged separation', { size: 16, weight: 700 }));
  rows.forEach(([a, b, sep, no], i) => {
    const y = 160 + i * 110;
    o.push(t(50, y + 30, a, { size: 20, weight: 700 }));
    o.push(t(50, y + 54, b, { size: 20, weight: 700 }));
    o.push(rect(x0, y, sep * sc, 70, '#f3d9c8', C.rust, 3, 4));
    o.push(t(x0 + (sep * sc) / 2, y + 44, String(sep), { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(rect(x0 + sep * sc, y, no * sc, 70, C.tealLight, C.tealDark, 3, 4));
    o.push(t(x0 + sep * sc + (no * sc) / 2, y + 44, String(no), { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
  });
  const n = note(50, 400, 800, [
    'Bowlby (1944): 12 of 14 affectionless psychopaths had prolonged early separation.',
    'Retrospective, correlational data; Bowlby made the diagnoses himself, so bias is possible.',
    'Rutter: deprivation (losing an attachment) differs from privation (never forming one).',
    ['Romanian Adoptees: 165 children; adoption after about six months: disinhibited attachment.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Bowlby’s 44 thieves study', o.join('\n'));
}

export const figures = [
  { name: '01-strange-situation-types', after: '## Ainsworth\'s Strange Situation', svg: strange(),
    alt: 'Bar chart of the share of Ainsworth\'s sample in each attachment type: secure about two-thirds, insecure-avoidant about a fifth and insecure-resistant about an eighth, with the typical behaviour of each type.',
    caption: 'Ainsworth\'s three attachment types and how common each was.' },
  { name: '02-learning-theory-v-bowlby', after: '## Explanations of attachment', svg: explanations(),
    alt: 'Two columns comparing learning theory, where attachment comes from feeding through classical and operant conditioning, with Bowlby\'s monotropic theory, where attachment is innate, with monotropy, social releasers, a critical period and the internal working model.',
    caption: 'Learning theory and Bowlby\'s monotropic theory side by side.' },
  { name: '03-44-thieves', after: '## Maternal deprivation and institutionalisation', svg: thieves(),
    alt: 'Stacked bars for Bowlby\'s 44 thieves study. Of 14 affectionless psychopaths, 12 had prolonged early separation and 2 did not. Of the other 30 thieves, 5 had prolonged separation and 25 did not.',
    caption: 'Prolonged early separation in Bowlby\'s 44 thieves study.' },
];
