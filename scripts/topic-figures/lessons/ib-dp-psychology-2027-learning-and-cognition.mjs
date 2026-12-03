// Figures for IB DP Psychology (2027) Learning and cognition. Facts are the lesson's own.
import { C, svg, t, tl, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'ib-dp-psychology-2027-learning-and-cognition';
const W = 900;
const wrap = (s, n) => { const out = []; let l = ''; for (const x of s.split(' ')) { if ((l + ' ' + x).trim().length > n) { out.push(l.trim()); l = x; } else l += ' ' + x; } if (l.trim()) out.push(l.trim()); return out; };
function card(x, y, w, h, title, text, fill, edge, { size = 15, tsize = 19, center = false } = {}) {
  const n = Math.floor((w - 28) / (0.58 * size));
  const cx = center ? x + w / 2 : x + 14, an = center ? 'middle' : 'start';
  return rect(x, y, w, h, fill, edge, 3, 14) + t(cx, y + 30, title, { size: tsize, weight: 700, fill: edge, anchor: an }) +
    tl(cx, y + 30 + size * 1.7, wrap(text, n), { size, anchor: an }, size * 1.35);
}

function ladder() {
  const o = [];
  const cards = [
    ['Conditioning', 'Simpler learning. It can work on overt behaviour without needing cognitive processes.', C.tealLight, C.tealDark],
    ['Mental schemas', 'Sophisticated learning uses mental representations (cognitive schemas) built from experience.', '#dfe9f6', C.blue],
    ['Social learning', 'People learn by observing others (Bandura: attention, retention, reproduction, motivation).', C.cream, C.olive],
    ['Thinking, deciding', 'Probably the most complex. Investigated with the dual processing model and cognitive biases.', '#f3d9c8', C.rust],
  ];
  cards.forEach(([a, b, f, e], i) => o.push(card(20 + i * 220, 110, 200, 200, a, b, f, e, { size: 15, tsize: 17 })));
  o.push(arrow(60, 342, 840, 342, { color: C.ink, w: 3.5 }));
  o.push(t(60, 328, 'simpler', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(840, 328, 'most complex', { size: 16, weight: 700, fill: C.muted, anchor: 'end' }));
  o.push(rect(20, 365, 860, 80, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(40, 395, 'Other processes: attention, perception, memory and language', { size: 17, weight: 700 }));
  o.push(t(40, 422, 'Scientists build a model, study biological, cultural and environmental factors, then design improvements.', { size: 15, fill: C.muted }));
  const n = note(20, 470, 860, [
    'Learning and cognition: how the guide orders its ideas',
    'Metacognition means thinking about our own thinking.',
    'Do not say conditioning "explains all learning": the guide separates it from sophisticated learning.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 30, 'From simple learning to complex thinking', o.join('\n'));
}

function anchoring() {
  const o = [];
  o.push(rect(100, 100, 700, 60, C.cream, C.olive, 3, 14));
  o.push(t(450, 125, 'Tversky and Kahneman (1974): a rigged wheel of fortune', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(450, 148, 'Then: estimate the percentage of African countries in the United Nations', { size: 15, anchor: 'middle' }));
  [[40, 10, 25, C.tealLight, C.tealDark], [460, 65, 45, '#f3d9c8', C.rust]].forEach(([x, wheel, med, f, e]) => {
    o.push(rect(x, 195, 400, 64, f, e, 3, 14));
    o.push(t(x + 200, 235, `Wheel stops at ${wheel}`, { size: 22, weight: 700, anchor: 'middle', fill: e }));
    o.push(arrow(x + 200, 262, x + 200, 296, { color: e, marker: e === C.rust ? 'ahR' : 'ahT', w: 3 }));
    o.push(t(x + 20, 322, `Median estimate: about ${med}`, { size: 18, weight: 700 }));
    o.push(rect(x + 20, 338, med * 7.6, 44, f, e, 3, 4));
    o.push(t(x + 28 + med * 7.6, 368, String(med), { size: 20, weight: 700, fill: e }));
  });
  const n = note(40, 415, 820, [
    'The anchor pulls the estimate towards it.',
    'The wheel was irrelevant to the question, so the anchor must have shifted the answer.',
    'Dual processing: fast, automatic judgements use heuristics that sometimes produce systematic errors.',
  ]);
  o.push(n.svg);
  return svg(W, 415 + n.height + 30, 'Anchoring bias: the wheel of fortune', o.join('\n'));
}

function models() {
  const o = [];
  o.push(t(235, 112, 'Multi-store model', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(235, 134, 'Atkinson and Shiffrin, 1968', { size: 15, anchor: 'middle', fill: C.muted }));
  [['Sensory memory', 150], ['Short-term memory', 240], ['Long-term memory', 330]].forEach(([s, y], i) => {
    o.push(rect(115, y, 240, 50, C.tealLight, C.tealDark, 3, 10));
    o.push(t(235, y + 32, s, { size: 18, weight: 700, anchor: 'middle' }));
    if (i < 2) { o.push(arrow(235, y + 52, 235, y + 88, { color: C.tealDark, marker: 'ahT', w: 3 })); o.push(t(250, y + 76, i === 0 ? 'attention' : 'rehearsal', { size: 15, weight: 700, fill: C.tealDark })); }
  });
  o.push(line(450, 105, 450, 395, C.panelEdge, 2));
  o.push(t(670, 112, 'Working memory model', { size: 21, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(670, 134, 'Baddeley and Hitch, 1974', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(rect(560, 150, 220, 50, '#dfe9f6', C.blue, 3, 10));
  o.push(t(670, 182, 'Central executive', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(line(620, 202, 550, 250, C.blue, 2.5)); o.push(line(720, 202, 775, 250, C.blue, 2.5));
  o.push(rect(460, 250, 180, 56, '#ffffff', C.blue, 3, 10));
  o.push(t(550, 284, 'Phonological loop', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(rect(670, 250, 210, 56, '#ffffff', C.blue, 3, 10));
  o.push(t(775, 284, 'Visuospatial sketchpad', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(`<rect x="560" y="335" width="220" height="56" rx="10" fill="#ffffff" stroke="${C.blue}" stroke-width="3" stroke-dasharray="7 5"/>`);
  o.push(t(670, 360, 'Episodic buffer', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(670, 380, 'added in 2000', { size: 14, anchor: 'middle', fill: C.muted }));
  const n = note(20, 415, 860, [
    'Comparing the two models',
    'Differ: one short-term store versus several components.',
    'Agree: limited capacity and transfer to long-term memory.',
    'Multi-store explains primacy and recency well; working memory explains dual-task findings.',
  ]);
  o.push(n.svg);
  return svg(W, 415 + n.height + 30, 'Two models of memory compared', o.join('\n'));
}

function lp() {
  const o = [];
  o.push(t(450, 100, 'Loftus and Palmer (1974): 45 students, seven films of traffic accidents', { size: 17, weight: 700, anchor: 'middle' }));
  const panels = [
    [30, 'Mean speed estimate (about, mph)', [['"smashed"', 41, 6, '41', C.rust], ['"hit"', 34, 6, '34', C.tealDark]]],
    [460, 'Said they saw broken glass (a week later)', [['"smashed"', 32, 6, '32%', C.rust], ['"hit"', 14, 6, '14%', C.tealDark]]],
  ];
  panels.forEach(([x, title, bars]) => {
    o.push(rect(x, 125, 410, 215, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(x + 205, 156, title, { size: 16, weight: 700, anchor: 'middle' }));
    bars.forEach(([lab, v, sc, txt, col], i) => {
      const y = 180 + i * 75;
      o.push(t(x + 16, y + 32, lab, { size: 16, weight: 700 }));
      o.push(rect(x + 105, y, v * sc, 46, col === C.rust ? '#f3d9c8' : C.tealLight, col, 3, 4));
      o.push(t(x + 113 + v * sc, y + 31, txt, { size: 18, weight: 700, fill: col }));
    });
  });
  const n = note(30, 370, 840, [
    'The verb in the question is an environmental influence on memory.',
    'Cognitive explanation: reconstructive memory (schema and reconstruction).',
    'Limitation: the film was not as emotional as a real crash.',
  ]);
  o.push(n.svg);
  return svg(W, 370 + n.height + 30, 'Wording changes what people remember', o.join('\n'));
}

export const figures = [
  { name: '01-simple-to-complex', after: '## What the guide says the context is about', svg: ladder(),
    alt: 'Four boxes ordered from simpler to most complex: conditioning, mental representations, social learning, and thinking and decision-making, with a strip noting attention, perception, memory and language as other processes.',
    caption: 'The context runs from simple conditioning to complex thinking.' },
  { name: '02-anchoring-bias', after: '### Cognitive biases', svg: anchoring(),
    alt: 'Tversky and Kahneman 1974: a wheel stopping at 10 led to a median estimate of about 25, and a wheel stopping at 65 led to a median of about 45, for the percentage of African countries in the United Nations.',
    caption: 'An irrelevant anchor shifted the estimates.' },
  { name: '03-memory-models', after: '## Cognitive processes', svg: models(),
    alt: 'The multi-store model (sensory, short-term and long-term memory linked by attention and rehearsal) beside the working memory model (central executive, phonological loop, visuospatial sketchpad and the episodic buffer added in 2000).',
    caption: 'Multi-store and working memory models compared.' },
  { name: '04-loftus-palmer', after: '## The class practical: an experiment', svg: lp(),
    alt: 'Loftus and Palmer 1974: the verb smashed gave a mean speed estimate of about 41 mph against about 34 mph for hit, and 32 per cent of the smashed group reported broken glass against 14 per cent of the hit group.',
    caption: 'Question wording changed speed estimates and later recall.' },
];
