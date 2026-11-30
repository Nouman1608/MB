import { C, svg, panel, t, arrow, path, badge } from '../style.mjs';
import { dash, line, dot, rect, note, axes } from '../shapes.mjs';
const W = 900;
const cpl = (w, size) => Math.floor(w / (size * 0.55));
const wrap = (s, max) => { const out = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > max) { out.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) out.push(c); return out; };
function box(x, y, w, h, title, body = [], o = {}) {
  const { fill = C.tealLight, edge = C.tealDark, size = 16, tsize = 17, tfill = C.ink, anchor = 'start', pad = 12, vmid = false } = o;
  const tx = anchor === 'middle' ? x + w / 2 : x + pad, tw = w - 2 * pad;
  const tls = title ? wrap(title, cpl(tw, tsize)) : [];
  const bls = body.flatMap((b) => wrap(b, cpl(tw, size)));
  const need = pad + tls.length * tsize * 1.3 + (tls.length && bls.length ? 3 : 0) + bls.length * size * 1.3 + pad - 4;
  if (need > h) console.warn('OVERFLOW box', title, need.toFixed(0), '>', h);
  let cy = y + pad + tsize - 2 + (vmid && need < h ? (h - need) / 2 : 0);
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
  tls.forEach((l) => { s += t(tx, cy, l, { size: tsize, weight: 700, fill: tfill, anchor }); cy += tsize * 1.3; });
  if (tls.length && bls.length) cy += 3;
  bls.forEach((l) => { s += t(tx, cy, l, { size, anchor }); cy += size * 1.3; });
  return s;
}
function nt(x, y, w, lines) {
  const lim = cpl(w - 40, 17);
  lines.forEach((l) => { const s = Array.isArray(l) ? l[0] : l; if (s.length > lim) console.warn('NOTE long', s.length, '>', lim, s); });
  return note(x, y, w, lines);
}
const finish = (title, body, ny, lines, sub) => { const n = nt(60, ny, 780, lines); return svg(W, ny + n.height + 40, title, body + n.svg, sub); };
export const slug = 'ib-dp-psychology-2027-human-relationships-interpersonal-relationships';

function table(o, cols, heads, rows, y0, rh, gap, sizes = {}) {
  heads.forEach((h, i) => o.push(box(cols[i][0], y0, cols[i][1], 38, h, [], { fill: C.tealDark, edge: C.tealDark, tfill: '#ffffff', pad: 8, tsize: 16 })));
  rows.forEach((row, j) => row.forEach((c, i) => o.push(box(cols[i][0], y0 + 44 + j * (rh + gap), cols[i][1], rh, i === 0 ? c : '', i === 0 ? [] : [c], { fill: i === 0 ? C.cream : '#fff', edge: i === 0 ? C.olive : C.tealDark, size: sizes.size || 14, tsize: sizes.tsize || 15, pad: 9 }))));
}

function messengers() {
  const o = [];
  const cols = [[40, 120], [160, 270], [430, 230], [660, 200]];
  table(o, cols, ['Messenger', 'Study and method', 'Finding', 'Caution'], [
    ['Oxytocin', 'Kosfeld et al. (2005): nasal spray of oxytocin or placebo, then a trust game', 'A larger share of the oxytocin group made the maximum investment', 'Random allocation supports cause; effects may be small'],
    ['Dopamine', 'Aron et al. (2005): fMRI of people intensely in love viewing a photo of their partner', 'Activity in dopamine-rich reward regions (ventral tegmental area, caudate nucleus)', 'Correlational: activity, not proof of cause'],
    ['Testosterone', 'Dabbs et al. (1987): saliva samples from male prisoners', 'Higher levels in those who had committed violent crimes', 'Cannot show direction; link modest'],
    ['Pheromones', 'Wedekind et al. (1995): women rated the smell of T-shirts worn by men', 'Tended to prefer men whose MHC genes differed from their own', 'Debated; replication mixed'],
  ], 100, 118, 8);
  return finish('Chemical messengers: studies and cautions', o.join(''), 650, [
    'Neurotransmitters work across synapses; hormones travel in the blood.',
    'Pheromones are released into the environment and may affect others of the species.',
    ['Evaluation: biological reductionism; small, mostly male or student samples.', { fill: C.tealDark }],
  ]);
}

function investment() {
  const o = [];
  o.push(box(40, 100, 820, 96, 'Social exchange theory (Thibaut and Kelley)', ['Weigh rewards and costs; compare the outcome with the comparison level (what we expect) and the comparison level for alternatives.'], { fill: C.cream, edge: C.olive }));
  const inp = [['Satisfaction', 'Raises commitment', C.tealDark], ['Investment', 'Time, shared friends, emotional effort: raises commitment', C.tealDark], ['Attractive alternatives', 'Lower commitment', C.rust]];
  inp.forEach(([a, b, col], i) => o.push(box(40, 222 + i * 96, 380, 88, a, [b], { fill: col === C.rust ? '#f6e4dc' : C.tealLight, edge: col, size: 15 })));
  o.push(arrow(424, 262, 556, 326, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(424, 358, 556, 358, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(424, 454, 556, 392, { color: C.rust, marker: 'ahR' }));
  o.push(box(560, 310, 300, 96, 'Commitment', ['Rusbult’s investment model'], { anchor: 'middle', vmid: true, fill: '#fff', edge: C.ink }));
  o.push(box(40, 520, 820, 70, 'Equity theory', ['Partners are happiest when the ratio of inputs to outputs seems fair.'], { fill: '#fff', edge: C.tealDark }));
  return finish('Social exchange and the investment model', o.join(''), 615, [
    'Worked example: Ayesha does most of the work keeping a friendship going.',
    'Rewards fall and costs rise, but she may stay if she has invested a lot.',
    ['She is more likely to stay if there are few attractive alternatives.', { fill: C.tealDark }],
  ]);
}

function communication() {
  const o = [];
  o.push(box(40, 100, 410, 180, 'Self-disclosure', ['Altman and Taylor: relationships deepen as partners share more personal information, gradually and reciprocally.', 'Aron et al. (1997): strangers answering escalating personal questions reported more closeness than pairs making small talk.'], { size: 15 }));
  o.push(box(470, 100, 390, 180, 'Patterns of conflict (Gottman)', ['Four damaging patterns: criticism, contempt, defensiveness and stonewalling.', 'Stable couples keep a high ratio of positive to negative interactions.'], { size: 15, fill: '#f6e4dc', edge: C.rust }));
  o.push(box(40, 300, 410, 160, 'Language style and accommodation', ['People adjust speech to be more like their partner’s.', 'Convergence signals liking and belonging; divergence signals distance.'], { size: 15, fill: C.cream, edge: C.olive }));
  o.push(box(470, 300, 390, 160, 'Digital communication', ['Texts and social media remove tone and body language, which can cause misunderstanding.', 'They also help people stay in touch and disclose more easily.'], { size: 15, fill: '#fff' }));
  return finish('Communication and language in relationships', o.join(''), 485, [
    'Observational research has high ecological validity.',
    'But being observed may change behaviour, and coding behaviour is subjective.',
    ['Culture affects what counts as polite or direct communication.', { fill: C.tealDark }],
  ]);
}

function strategies() {
  const o = [];
  const cols = [[40, 290], [330, 230], [560, 300]];
  table(o, cols, ['Strategy', 'Based on', 'How it works'], [
    ['Communication training for couples', 'Gottman-type observation', 'Active listening, soften complaints, take breaks when overwhelmed'],
    ['Attribution retraining', 'Cognitive explanations', 'Question negative explanations of a partner’s behaviour'],
    ['Structured self-disclosure', 'Social penetration theory', 'Escalating, reciprocal sharing'],
    ['Shared goals and contact between groups', 'Social identity and contact ideas', 'Cooperative tasks reduce conflict'],
    ['Anger management and social skills training', 'Cognitive and social learning accounts of aggression', 'Spot triggers, reframe hostile interpretations, practise calm responses'],
  ], 100, 80, 8, { size: 15, tsize: 16 });
  return finish('Strategies for improving relationships', o.join(''), 625, [
    'A good answer names the strategy, the explanation behind it and the evidence.',
    'Evaluate: does the change last, and do both people want to change?',
  ]);
}

export const figures = [
  { name: '01-chemical-messengers', after: '## 1. Chemical messengers', svg: messengers(),
    alt: 'A table-style diagram of four chemical messengers with a study, a finding and a caution: oxytocin (Kosfeld et al. 2005), dopamine (Aron et al. 2005), testosterone (Dabbs et al. 1987) and pheromones (Wedekind et al. 1995).',
    caption: 'Four chemical messengers, the study behind each and its main caution.' },
  { name: '02-investment-model', after: '### Social exchange and investment', svg: investment(),
    alt: 'Social exchange theory weighs rewards and costs against comparison levels. In Rusbult’s investment model, satisfaction and investment raise commitment while attractive alternatives lower it. Equity theory says partners are happiest when inputs and outputs seem fair.',
    caption: 'Satisfaction and investment raise commitment; attractive alternatives lower it.' },
  { name: '03-communication', after: '## 3. Communication and language', svg: communication(),
    alt: 'Four boxes summarise communication in relationships: self-disclosure (Altman and Taylor, Aron et al. 1997), Gottman’s four damaging conflict patterns, language style and accommodation, and digital communication.',
    caption: 'Self-disclosure, conflict patterns, language style and digital communication.' },
  { name: '04-improvement-strategies', after: '## 4. Strategies for improving relationships', svg: strategies(),
    alt: 'A table-style diagram of five strategies for improving relationships, each linked to the explanation it is based on: communication training, attribution retraining, structured self-disclosure, shared goals and contact between groups, and anger management and social skills training.',
    caption: 'Each improvement strategy rests on an explanation.' },
];
