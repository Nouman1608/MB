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
export const slug = 'ib-dp-psychology-2027-human-relationships-group-behaviour';

function berry() {
  const o = [];
  o.push(t(525, 106, 'Do I want contact with the new culture?', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(box(190, 120, 330, 40, 'Yes', [], { fill: C.tealDark, edge: C.tealDark, tfill: '#fff', anchor: 'middle', vmid: true }));
  o.push(box(530, 120, 330, 40, 'No', [], { fill: C.tealDark, edge: C.tealDark, tfill: '#fff', anchor: 'middle', vmid: true }));
  o.push(box(40, 170, 140, 150, 'Do I want to keep my own culture? Yes', [], { fill: C.tealDark, edge: C.tealDark, tfill: '#fff', tsize: 18, anchor: 'middle', vmid: true }));
  o.push(box(40, 330, 140, 150, 'Do I want to keep my own culture? No', [], { fill: C.tealDark, edge: C.tealDark, tfill: '#fff', tsize: 18, anchor: 'middle', vmid: true }));
  const cell = (x, y, name, ex, fill, edge) => o.push(box(x, y, 330, 150, name, [ex], { fill, edge, tsize: 20, anchor: 'middle', vmid: true }));
  cell(190, 170, 'Integration', 'A student keeps speaking Urdu at home and joins the school football team.', C.tealLight, C.tealDark);
  cell(530, 170, 'Separation', 'A community lives mainly within its own networks and avoids the new culture.', '#fff', C.tealDark);
  cell(190, 330, 'Assimilation', 'A family adopts the local language and customs and drops its own.', '#fff', C.tealDark);
  cell(530, 330, 'Marginalisation', 'A person feels cut off from both cultures.', '#f6e4dc', C.rust);
  return finish('Berry’s model of acculturation', o.join(''), 505, [
    'Acculturative stress: language barriers, discrimination, loss of social support.',
    'Berry et al. (2006): an integration profile was generally linked to better adaptation',
    ['than marginalisation. Correlational and self-reported, so cause is unclear.', { fill: C.tealDark }],
  ]);
}

function conformity() {
  const o = [];
  o.push(box(40, 100, 400, 130, 'Normative influence', ['Going along to be liked or avoid rejection. Behaviour changes, belief may not.'], { fill: C.tealLight, edge: C.tealDark }));
  o.push(box(460, 100, 400, 130, 'Informational influence', ['Going along because you think the group knows better, especially when the situation is unclear. Belief often changes too.'], { fill: C.cream, edge: C.olive }));
  o.push(t(450, 254, 'Deutsch and Gerard (1955)', { size: 15, fill: C.muted, anchor: 'middle', italic: true }));
  o.push(box(40, 272, 400, 200, 'Asch (1951, 1956)', ['Line judgements with confederates giving the same wrong answer on set trials.', 'About a third of critical-trial responses followed the majority; about three-quarters conformed at least once.', 'Conformity dropped when one confederate gave the correct answer.'], { fill: '#fff', edge: C.tealDark, size: 15 }));
  o.push(box(460, 272, 400, 200, 'Sherif (1935)', ['Participants judged how far a point of light seemed to move in a dark room (autokinetic effect).', 'Alone, estimates varied. In a group, estimates converged to a group norm.', 'An example of informational influence in an ambiguous task.'], { fill: C.cream, edge: C.olive, size: 15 }));
  o.push(box(40, 488, 820, 84, 'Bond and Smith (1996)', ['Meta-analysis of Asch-task studies: higher conformity in collectivist than individualist cultures.'], { fill: '#fff', edge: C.tealDark, size: 15 }));
  return finish('Conformity: two reasons and two classic studies', o.join(''), 598, [
    'Evaluation: lab control gives clear cause and effect, but the line task is artificial.',
    'Early samples were mostly American male students; deception and stress raise ethics.',
  ]);
}

function sit() {
  const o = [];
  const s = [['1. Categorisation', 'We sort people into groups, including ourselves.'], ['2. Identification', 'We adopt our group’s identity and take pride from it.'], ['3. Comparison', 'We compare our group with others and favour the in-group.']];
  s.forEach(([a, c], i) => {
    o.push(box(40 + i * 280, 100, 240, 120, a, [c]));
    if (i < 2) o.push(arrow(282 + i * 280, 160, 318 + i * 280, 160, { color: C.tealDark, marker: 'ahT' }));
  });
  o.push(arrow(720, 222, 720, 254, { color: C.rust, marker: 'ahR' }));
  o.push(box(40, 258, 800, 56, 'In-group favouritism and, sometimes, hostility to the out-group', [], { fill: '#f6e4dc', edge: C.rust, anchor: 'middle', vmid: true }));
  o.push(box(40, 340, 390, 210, 'Tajfel et al. (1971): minimal groups', ['Schoolboys were assigned to groups on a trivial basis, such as a supposed preference for a type of painting.', 'They allocated points to anonymous others and gave more to their own group, even with no personal gain.'], { fill: '#fff', edge: C.tealDark, size: 15 }));
  o.push(box(450, 340, 390, 210, 'Sherif (1954): Robbers Cave', ['Two groups of boys at a summer camp developed hostility during competition.', 'Tasks that needed both groups to cooperate toward shared (superordinate) goals reduced the conflict.'], { fill: C.cream, edge: C.olive, size: 15 }));
  return finish('Social identity theory (Tajfel and Turner)', o.join(''), 575, [
    'SIT explains in-group favouritism through categorisation, identification, comparison.',
    'Evaluation: minimal group studies are artificial and may reflect demand characteristics.',
  ]);
}

function compliance() {
  const o = [];
  const r = [
    ['Foot-in-the-door', 'A small request first', 'Then a larger one'],
    ['Door-in-the-face', 'A large request is refused', 'Then a smaller one is made'],
    ['Low-ball', 'Agreement is gained first', 'Then the cost is raised'],
    ['That’s-not-all', 'An offer is made', 'It is improved before the person answers'],
  ];
  r.forEach(([a, b, c], i) => {
    const y = 100 + i * 100;
    o.push(box(40, y, 220, 84, a, [], { fill: C.cream, edge: C.olive, anchor: 'middle', vmid: true }));
    o.push(box(290, y, 260, 84, 'Step 1', [b], { anchor: 'middle', vmid: true, tsize: 14, size: 16 }));
    o.push(arrow(552, y + 42, 596, y + 42, { color: C.tealDark, marker: 'ahT' }));
    o.push(box(600, y, 260, 84, 'Step 2', [c], { anchor: 'middle', vmid: true, tsize: 14, size: 16, fill: '#fff' }));
  });
  return finish('Compliance techniques: how each one works', o.join(''), 520, [
    'Compliance is going along with a direct request; no group pressure is needed.',
    'Freedman and Fraser (1966): foot-in-the-door. Cialdini et al. (1975): door-in-the-face.',
    ['Usual explanations: self-perception and reciprocity.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-berry-acculturation', after: '## 1. Acculturation', svg: berry(),
    alt: 'A two by two grid of Berry’s model. Keeping own culture and contact with the new culture gives integration; keeping own culture without contact gives separation; not keeping own culture but having contact gives assimilation; neither gives marginalisation. Each cell has the lesson’s example.',
    caption: 'Berry’s four acculturation strategies from two questions.' },
  { name: '02-conformity', after: '## 2. Conformity', svg: conformity(),
    alt: 'Normative influence (going along to be liked) and informational influence (going along because the group seems to know better) are contrasted, with Asch’s line experiments, Sherif’s autokinetic effect study and the Bond and Smith meta-analysis on culture.',
    caption: 'Normative and informational influence, with Asch, Sherif and Bond and Smith.' },
  { name: '03-social-identity-theory', after: '## 4. Social identity theory', svg: sit(),
    alt: 'Social identity theory: categorisation, identification and comparison lead to in-group favouritism and sometimes hostility to the out-group. Tajfel’s minimal group studies and Sherif’s Robbers Cave study are summarised below.',
    caption: 'Three SIT processes, the minimal group studies and Robbers Cave.' },
  { name: '04-compliance-techniques', after: '## 5. Compliance techniques', svg: compliance(),
    alt: 'Four compliance techniques shown as two-step sequences: foot-in-the-door (small request then larger), door-in-the-face (large request refused then smaller), low-ball (agreement then raised cost) and that’s-not-all (offer improved before answering).',
    caption: 'Four compliance techniques as two-step sequences.' },
];
