// Figures for AQA A-level Psychology 7182, Clinical psychology and mental health. Facts are the lesson's own.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-psychology-7182-clinical-psychology-and-mental-health';
const W = 900;

// ---------- 1. Four definitions ----------
function definitions() {
  const o = [];
  const cards = [
    ['Statistical infrequency', 'Rare in the population, e.g. IQ below 70 (about 2%)', 'Some rare traits are desirable', C.tealLight, C.tealDark],
    ['Deviation from social norms', 'Breaks unwritten rules of acceptable behaviour', 'Norms vary across cultures and time', C.cream, C.olive],
    ['Failure to function', 'Cannot cope with ordinary daily demands', '“Adequate” is subjective', '#dfe9f6', C.blue],
    ['Deviation from ideal mental health', 'Falls short of Jahoda’s (1958) criteria', 'Standard so high most people fail it', '#f3d9c8', C.rust],
  ];
  cards.forEach(([h, d, lim, fill, edge], i) => {
    const x = 50 + (i % 2) * 405, y = 110 + Math.floor(i / 2) * 165;
    o.push(rect(x, y, 395, 150, fill, edge, 3.5, 16));
    o.push(t(x + 197, y + 36, h, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 20, y + 74, d, { size: 14.5 }));
    o.push(t(x + 20, y + 112, 'Limitation: ' + lim, { size: 14.5, weight: 700, fill: C.muted }));
  });
  const n = note(50, 450, 800, [
    'Jahoda’s criteria include autonomy, resistance to stress and mastery of the environment.',
    'Rosenhan and Seligman (1989): signs include distress and irrational or dangerous behaviour.',
    ['No single definition is adequate alone: clinicians use several together.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'Four definitions of abnormality', o.join('\n'));
}

// ---------- 2. Two-process model ----------
function twoProcess() {
  const o = [];
  o.push(t(50, 118, '1. Acquisition: classical conditioning', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(rect(50, 135, 220, 70, C.tealLight, C.tealDark, 3, 12));
  o.push(t(160, 165, 'Neutral stimulus', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(160, 188, 'e.g. white rat', { size: 14, anchor: 'middle' }));
  o.push(t(300, 178, '+', { size: 30, weight: 700, anchor: 'middle' }));
  o.push(rect(330, 135, 240, 70, '#f3d9c8', C.rust, 3, 12));
  o.push(t(450, 165, 'Unconditioned stimulus', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(450, 188, 'e.g. loud noise: fear', { size: 14, anchor: 'middle' }));
  o.push(arrow(575, 170, 625, 170));
  o.push(rect(630, 135, 220, 70, C.cream, C.olive, 3, 12));
  o.push(t(740, 165, 'Conditioned stimulus', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(740, 188, 'produces fear alone', { size: 14, anchor: 'middle' }));
  o.push(t(50, 250, '2. Maintenance: operant conditioning', { size: 19, weight: 700, fill: C.tealDark }));
  const steps = [['Avoid the', 'phobic stimulus'], ['Anxiety', 'is reduced'], ['Negative', 'reinforcement'], ['Avoidance', 'repeated']];
  steps.forEach(([a, b], i) => {
    const x = 50 + i * 215;
    o.push(rect(x, 270, 180, 70, i === 2 ? C.cream : '#ffffff', i === 2 ? C.olive : C.panelEdge, 3, 12));
    o.push(t(x + 90, 300, a, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(x + 90, 322, b, { size: 16, weight: 700, anchor: 'middle' }));
    if (i < 3) o.push(arrow(x + 184, 305, x + 211, 305, { w: 3 }));
  });
  o.push(t(450, 372, 'The person never meets the stimulus without harm, so the fear is never unlearned.', { size: 15, anchor: 'middle', fill: C.rust, weight: 700 }));
  const n = note(50, 400, 800, [
    'Little Albert (Watson and Rayner, 1920): rat paired with a loud noise; fear generalised.',
    'Mowrer (1960): classical conditioning acquires the phobia; operant conditioning maintains it.',
    ['Limitation: not everyone with a phobia remembers a frightening experience.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'The two-process model of phobias', o.join('\n'));
}

// ---------- 3. SD v flooding ----------
function treatments() {
  const o = [];
  o.push(rect(50, 110, 385, 270, C.tealLight, C.tealDark, 3.5, 16));
  o.push(t(242, 146, 'Systematic desensitisation', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const sd = ['1. Learn a relaxation technique', '2. Build an anxiety hierarchy,', '    least to most frightening', '3. Climb the hierarchy, moving on', '    only when relaxed at each step'];
  sd.forEach((s, i) => o.push(t(75, 185 + i * 30, s, { size: 16 })));
  o.push(t(242, 355, 'Reciprocal inhibition: fear and relaxation cannot coexist', { size: 13, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(465, 110, 385, 270, '#f3d9c8', C.rust, 3.5, 16));
  o.push(t(657, 146, 'Flooding', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  const fl = ['1. Face the most frightening', '    situation straight away', '2. One long session, no escape', '3. Fear peaks, then subsides', '    (extinction)'];
  fl.forEach((s, i) => o.push(t(490, 185 + i * 30, s, { size: 16 })));
  o.push(t(657, 355, 'Learns the stimulus is harmless', { size: 13, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(50, 410, 800, [
    'SD suits a wide range of patients, who control the pace.',
    'Flooding is quicker and cheaper but highly distressing; some drop out.',
    ['Both are exposure therapies based on how the phobia was learned.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 410 + n.height + 40, 'Treating phobias: SD and flooding', o.join('\n'));
}

// ---------- 4. Beck and Ellis ----------
function cognitive() {
  const o = [];
  o.push(rect(300, 110, 300, 60, C.cream, C.olive, 3.5, 14));
  o.push(t(450, 138, 'Beck’s negative triad', { size: 19, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(450, 158, 'faulty processing + negative self-schemas', { size: 13, anchor: 'middle' }));
  const tri = [['The self', '“I am a failure”'], ['The world', '“People are against me”'], ['The future', '“Nothing will ever get better”']];
  tri.forEach(([h, q], i) => {
    const x = 50 + i * 275;
    o.push(arrow(450, 172, x + 125, 208, { w: 3 }));
    o.push(rect(x, 212, 250, 70, C.tealLight, C.tealDark, 3, 12));
    o.push(t(x + 125, 240, h, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(x + 125, 265, q, { size: 14, anchor: 'middle', italic: true }));
  });
  o.push(t(50, 320, 'Ellis’s ABC model (1962): beliefs, not events, cause the emotion', { size: 17, weight: 700, fill: C.blue }));
  const abc = [['A', 'Activating event', 'e.g. failing a driving test'], ['B', 'Belief', '“I must always succeed”'], ['C', 'Consequence', 'e.g. depression']];
  abc.forEach(([k, h, e], i) => {
    const x = 50 + i * 275;
    o.push(rect(x, 335, 250, 80, '#dfe9f6', C.blue, 3, 12));
    o.push(t(x + 20, 385, k, { size: 36, weight: 700, fill: C.blue }));
    o.push(t(x + 60, 370, h, { size: 16, weight: 700 }));
    o.push(t(x + 60, 394, e, { size: 13 }));
    if (i < 2) o.push(arrow(x + 253, 375, x + 272, 375, { w: 3 }));
  });
  const n = note(50, 445, 800, [
    'CBT challenges irrational thoughts: ABC becomes ABCDE (Dispute, Effective new belief).',
    'Behavioural activation encourages a return to rewarding activities.',
    ['Limitation: hard to tell whether negative thinking causes depression or results from it.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 445 + n.height + 40, 'The cognitive approach to depression', o.join('\n'));
}

export const figures = [
  { name: '01-definitions', after: '## Definitions in the field of mental health', svg: definitions(),
    alt: 'Four cards summarising the definitions of abnormality: statistical infrequency, deviation from social norms, failure to function adequately and deviation from ideal mental health, each with one limitation.',
    caption: 'The four definitions of abnormality and one limitation of each.' },
  { name: '02-two-process-model', after: '## The behavioural approach to phobias', svg: twoProcess(),
    alt: 'Flow diagram of the two-process model. Acquisition: a neutral stimulus paired with an unconditioned stimulus becomes a conditioned stimulus producing fear. Maintenance: avoiding the stimulus reduces anxiety, which is negative reinforcement, so avoidance is repeated.',
    caption: 'Mowrer\'s two-process model: acquisition and maintenance.' },
  { name: '03-sd-and-flooding', after: '## The behavioural approach to phobias', svg: treatments(),
    alt: 'Two panels comparing systematic desensitisation, with relaxation and an anxiety hierarchy climbed step by step, and flooding, with immediate exposure to the most frightening situation until the fear subsides.',
    caption: 'Systematic desensitisation compared with flooding.' },
  { name: '04-beck-and-ellis', after: '## The cognitive approach to depression', svg: cognitive(),
    alt: 'Beck\'s negative triad of negative views about the self, the world and the future, and Ellis\'s ABC model: an activating event, a belief and a consequence.',
    caption: 'Beck\'s negative triad and Ellis\'s ABC model.' },
];
