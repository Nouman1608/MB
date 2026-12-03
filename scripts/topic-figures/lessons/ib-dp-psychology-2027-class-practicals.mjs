import { C, svg, panel, t, tl, arrow } from '../style.mjs';
import { note as _n } from '../shapes.mjs';
const W = 900;
const wrap = (s, size, w) => {
  const m = Math.max(4, Math.floor(w / (size * 0.55)));
  const out = []; let cur = '';
  for (const wd of String(s).split(' ')) {
    if ((cur + ' ' + wd).trim().length > m && cur) { out.push(cur); cur = wd; } else cur = (cur + ' ' + wd).trim();
  }
  if (cur) out.push(cur);
  return out;
};
const R = (x, y, w, h, fill, edge = C.ink, sw = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
// grid: header row + rows, column widths cols. returns {svg,h}
function grid(x, y, cols, head, rows, { size = 15, lh = 20, pad = 10, headFill = C.teal, firstBold = true } = {}) {
  let s = '', cy = y;
  const hl = head.map((h, i) => wrap(h, size + 1, cols[i] - 2 * pad));
  const hh = Math.max(...hl.map((l) => l.length)) * lh + 2 * pad - 4;
  let cx = x;
  head.forEach((h, i) => { s += R(cx, cy, cols[i], hh, headFill) + tl(cx + pad, cy + pad + size - 1, hl[i], { size: size + 1, weight: 700 }, lh); cx += cols[i]; });
  cy += hh;
  rows.forEach((r, ri) => {
    const ls = r.map((c, i) => wrap(c, size, cols[i] - 2 * pad));
    const rh = Math.max(...ls.map((l) => l.length)) * lh + 2 * pad - 4;
    cx = x;
    r.forEach((c, i) => {
      s += R(cx, cy, cols[i], rh, i === 0 ? C.tealLight : '#ffffff') + tl(cx + pad, cy + pad + size - 1, ls[i], { size, weight: i === 0 && firstBold ? 700 : 400, fill: C.ink }, lh);
      cx += cols[i];
    });
    cy += rh;
  });
  return { svg: s, h: cy - y };
}
// cards: row of boxes with bold head and wrapped body paragraphs. items {w, head, body[], fill, hc}
function cards(x, y, items, gap = 20, { size = 15, lh = 20, pad = 14, arrows = false } = {}) {
  const pre = items.map((it) => ({
    hl: wrap(it.head, size + 2, it.w - 2 * pad),
    bl: (it.body || []).map((b) => wrap(b, size, it.w - 2 * pad)),
  }));
  const hs = pre.map((p) => p.hl.length * (lh + 2) + p.bl.reduce((a, l) => a + l.length * lh + 6, 0) + 2 * pad - 6);
  const h = Math.max(...hs);
  let s = '', cx = x;
  items.forEach((it, i) => {
    s += R(cx, y, it.w, h, it.fill || '#ffffff', C.panelEdge, 2.5);
    let ty = y + pad + size + 1;
    s += tl(cx + pad, ty, pre[i].hl, { size: size + 2, weight: 700, fill: it.hc || C.ink }, lh + 2);
    ty += pre[i].hl.length * (lh + 2) + 2;
    pre[i].bl.forEach((l) => { s += tl(cx + pad, ty, l, { size }, lh); ty += l.length * lh + 6; });
    if (arrows && i < items.length - 1) s += arrow(cx + it.w + 5, y + h / 2, cx + it.w + gap - 5, y + h / 2, { w: 3 });
    cx += it.w + gap;
  });
  return { svg: s, h };
}
// note panel with wrapped lines; first bold
function nt(x, y, w, lines, size = 16) {
  const lh = 22;
  const L = lines.map((l) => { const [tx, o = {}] = Array.isArray(l) ? l : [l]; return [wrap(tx, size, w - 40), o]; });
  const n = L.reduce((a, [l]) => a + l.length, 0);
  const h = n * lh + 30 + (L.length - 1) * 4;
  let s = panel(x, y, w, h, '#ffffff', C.panelEdge), ty = y + 30;
  L.forEach(([l, o], i) => { s += tl(x + 20, ty, l, { size, weight: i === 0 ? 700 : 400, ...o }, lh); ty += l.length * lh + 4; });
  return { svg: s, h };
}
const label = (x, y, s, o = {}) => t(x, y, s, { size: 17, weight: 700, ...o });
const fin = (title, parts, sub) => { // parts: array of fn(y) => {svg,h}; stacked with gap
  let y = sub ? 112 : 92, out = '';
  parts.forEach((p) => { const r = typeof p === 'function' ? p(y) : p; out += r.svg; y += r.h + 24; });
  return svg(W, y + 16, title, out, sub);
};
const bar = (x, y, w, text, fill = C.cream, edge = C.olive, size = 16) => {
  const l = wrap(text, size, w - 30); const h = l.length * 22 + 20;
  return { svg: R(x, y, w, h, fill, edge) + tl(x + w / 2, y + 28, l, { size, weight: 700, anchor: 'middle' }, 22), h };
};
export const slug = 'ib-dp-psychology-2027-class-practicals';

function f1() {
  return fin('The four class practicals', [
    (y) => grid(40, y, [190, 330, 300], ['Context', 'Type of practical', 'Minimum sample (student-led)'], [
      ['Health and well-being', 'Interview (structured, semi-structured or focus group)', 'One participant (individual interview) or three to eight (one focus group)'],
      ['Human development', 'Observation (naturalistic or controlled, overt or covert, participant or non-participant)', 'One participant'],
      ['Human relationships', 'Survey/questionnaire (used interchangeably)', '10 participants'],
      ['Learning and cognition', 'Experiment (true or quasi-)', 'Five participants'],
    ]),
    (y) => nt(40, y, 820, [
      'Running the practicals',
      'Practicals take place during lesson time; the teacher can be the researcher and the students the participants.',
      'Extra student-led practicals are allowed but not compulsory: explicit teacher permission on a class practical research form, and ethical guidelines.',
      'The examples in each context are suggestions only.',
      'A brief record (aim, procedure, sampling technique, sample findings, ethics) is not assessed but helps.',
    ]),
  ]);
}

function f2() {
  return fin('The four methods compared', [
    (y) => cards(40, y, [
      { w: 400, head: 'Interview', body: ['Structured: fixed questions in a fixed order; comparable, little exploration.', 'Semi-structured: planned questions plus follow-ups; rich qualitative data, harder to compare, depends on interviewer skill.', 'Focus group: moderated discussion; shows influence between people but can suffer from dominant members and conformity.'], fill: C.tealLight, hc: C.tealDark },
      { w: 400, head: 'Observation', body: ['Naturalistic or controlled; overt or covert; participant or non-participant.', 'Strengths: high ecological validity; see what people do rather than what they say.', 'Limitations: observer bias, no control of extraneous variables, interpreting behaviour.'], fill: C.cream, hc: C.olive },
    ], 20),
    (y) => cards(40, y, [
      { w: 400, head: 'Survey or questionnaire', body: ['Closed questions give quantitative data; open questions give qualitative data.', 'Strengths: reach many people quickly; anonymity.', 'Limitations: social desirability, response bias, misunderstanding of questions.'], fill: '#dfe9f6', hc: C.blue },
      { w: 400, head: 'Experiment', body: ['Manipulates an independent variable and measures a dependent variable.', 'True: random allocation to conditions, so it supports causal claims.', 'Quasi-: uses groups that already exist, so the independent variable is not manipulated and causality is weaker.'], fill: '#f6e4dc', hc: C.rust },
    ], 20),
  ]);
}

function f3() {
  return fin('Five sampling techniques', [
    (y) => grid(40, y, [150, 260, 205, 205], ['Technique', 'How it works', 'Advantage', 'Disadvantage'], [
      ['Self-selected (volunteer)', 'Participants choose to take part, for example by replying to an advert.', 'Easy and ethical.', 'Biased towards the motivated.'],
      ['Opportunity (convenience)', 'Whoever is available, such as classmates.', 'Quick.', 'Unrepresentative.'],
      ['Stratified', 'The population is divided into groups (strata) and each is sampled in proportion.', 'Representative.', 'Needs detailed information about the population.'],
      ['Random', 'Every member of the population has an equal chance of selection.', 'Least biased.', 'Needs a full list of the population; often impractical.'],
      ['Snowball', 'Participants recruit others.', 'Good for hard-to-reach groups.', 'The sample is not representative.'],
    ]),
    (y) => nt(40, y, 820, [
      'Exam habit: be ready for each technique',
      'Be ready to describe each technique and give one advantage and one disadvantage.',
    ]),
  ]);
}

function f4() {
  return fin('Paper 2 Section A: the four questions', [
    (y) => cards(40, y, [
      { w: 190, head: '1a: 4 marks', body: ['Knowledge and understanding of the research methodology.'], fill: C.tealLight, hc: C.tealDark },
      { w: 190, head: '1b: 4 marks', body: ['Application of a concept to the practical.'], fill: C.cream, hc: C.olive },
      { w: 190, head: '1c: 6 marks', body: ['Compare and contrast.'], fill: '#dfe9f6', hc: C.blue },
      { w: 190, head: '1d: 6 marks', body: ['Design.'], fill: '#f6e4dc', hc: C.rust },
    ], 20),
    (y) => grid(40, y, [90, 730], ['Part', 'How to prepare'], [
      ['1a', 'Define the method and its key terms accurately (for example semi-structured interview, quasi-experiment, overt observation).'],
      ['1b', 'Choose a concept (bias, causality, change, measurement, perspective or responsibility) and make at least two clear links to your practical.'],
      ['1c', 'Plan similarities and differences between two methods: purpose, data type, sampling, ethics, validity, ability to show causality.'],
      ['1d', 'Describe an ordered procedure someone else could repeat: participants and sampling, materials, instructions, consent and debrief, data collection and analysis.'],
    ]),
    (y) => nt(40, y, 820, [
      'Four compulsory questions',
      'The focus is on the research method, not on the context in which you conducted the practical.',
      'The mark scheme uses markbands.',
    ]),
  ]);
}

export const figures = [
  { name: '01-four-practicals', after: '## What the guide requires', svg: f1(),
    alt: 'Table of the four class practicals: interview for health and well-being (one participant or three to eight in a focus group), observation for human development (one participant), survey or questionnaire for human relationships (10 participants) and experiment for learning and cognition (five participants). A note lists the guide rules for running them.',
    caption: 'Each context has one required type of practical and a minimum sample for student-led work.' },
  { name: '02-four-methods', after: '## The four methods', svg: f2(),
    alt: 'Four boxes compare interview, observation, survey or questionnaire and experiment, giving the variants, strengths and limitations of each. A true experiment allocates participants randomly and supports causal claims; a quasi-experiment uses existing groups and is weaker on causality.',
    caption: 'Know the variants, strengths and limitations of each method.' },
  { name: '03-sampling-techniques', after: '## Sampling techniques', svg: f3(),
    alt: 'Table of five sampling techniques (self-selected, opportunity, stratified, random and snowball), each with how it works, one advantage and one disadvantage.',
    caption: 'Five sampling techniques, each with one advantage and one disadvantage.' },
  { name: '04-paper-2-section-a', after: '## Paper 2 Section A: the four questions', svg: f4(),
    alt: 'The four Paper 2 Section A questions: 1a knowledge and understanding of the research methodology (4 marks), 1b application of a concept to the practical (4 marks), 1c compare and contrast (6 marks) and 1d design (6 marks), with how to prepare for each.',
    caption: 'Section A tests the method, not the topic: four questions, four skills.' },
];
