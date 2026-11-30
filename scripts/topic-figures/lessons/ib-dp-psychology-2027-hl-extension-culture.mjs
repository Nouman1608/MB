import { C, svg, panel, t, arrow, path, badge } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';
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
export const slug = 'ib-dp-psychology-2027-hl-extension-culture';

function levels() {
  const o = [];
  const b = [['Local culture', 'One of three levels psychologists consider.'], ['Enculturated culture', 'Norms learned from childhood (enculturation).'], ['Global culture', 'Cultural diffusion raises questions about globalisation.']];
  b.forEach(([a, c], i) => o.push(box(40 + i * 285, 100, 250, 124, a, [c], { anchor: 'middle', vmid: true })));
  o.push(arrow(735, 226, 735, 258, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(40, 262, 820, 60, 'Globalisation: effect on mental and physical health, identity and relationships', [], { fill: C.cream, edge: C.olive, anchor: 'middle', vmid: true }));
  o.push(t(450, 364, 'Two research problems named in the guide', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(box(40, 382, 410, 180, 'Ecological fallacy', ['Assuming that because a person belongs to a cultural group, they share that group’s norms.', 'Group averages say little about an individual.'], { fill: '#f6e4dc', edge: C.rust }));
  o.push(box(470, 382, 390, 180, 'Imposed etic bias (researcher bias)', ['Applying findings from one culture to another.', 'Guide’s example: modesty findings from one African culture applied to a South American culture because both are agricultural societies.'], { fill: '#f6e4dc', edge: C.rust }));
  return finish('Culture: three levels and two research problems', o.join(''), 585, [
    'The guide stresses perspective, including Indigenous perspectives on health.',
    'Operationalising variables in the study of culture is difficult.',
    ['Name the cultural factor, not just “culture”.', { fill: C.tealDark }],
  ]);
}

function contexts() {
  const o = [];
  const d = [
    ['Health and well-being', ['Role of culture in health and well-being', 'Diagnosing and treating mental health issues', 'Cross-cultural prevalence of mental health issues']],
    ['Human development', ['Cultural dimensions and children’s development', 'Can Western models explain Indigenous cultures (or vice versa)?', 'Role of culture in developing the self']],
    ['Human relationships', ['Developing and maintaining cross-cultural relationships', 'Culture and strategies in cross-cultural communication']],
    ['Learning and cognition', ['Role of culture on learning and cognition', 'Role of bilingualism on other cognitive processes', 'Are learning and cognition similar and different across cultures?']],
  ];
  d.forEach(([a, l], i) => o.push(box(40 + (i % 2) * 430, 100 + Math.floor(i / 2) * 200, 390, 180, a, l.map((x) => '• ' + x), { size: 16 })));
  return finish('Culture: areas of inquiry in each context', o.join(''), 505, [
    'These are examples of areas of inquiry printed in the guide.',
    'Paper 3 sources reflect one extension inside one context.',
    ['Example from the guide: the role of culture in group dynamics.', { fill: C.tealDark }],
  ]);
}

function tools() {
  const o = [];
  o.push(box(40, 100, 400, 100, 'Etic', ['Compares cultures using the same measures.'], { anchor: 'middle', vmid: true }));
  o.push(box(460, 100, 400, 100, 'Emic', ['Studies a culture from the inside.'], { anchor: 'middle', vmid: true, fill: C.cream, edge: C.olive }));
  o.push(arrow(240, 202, 240, 238, { color: C.rust, marker: 'ahR' }));
  o.push(box(40, 242, 820, 70, 'Imposed etic bias', ['A measure created in one culture is used as if it applied in another.'], { fill: '#f6e4dc', edge: C.rust, anchor: 'middle', vmid: true }));
  o.push(t(450, 356, 'Berry’s model: four strategies for adapting to a new culture', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  ['Integration', 'Assimilation', 'Separation', 'Marginalisation'].forEach((s, i) => o.push(box(40 + i * 210, 376, 190, 56, s, [], { anchor: 'middle', vmid: true, fill: '#fff', edge: C.tealDark })));
  return finish('Culture: etic and emic, and acculturation', o.join(''), 460, [
    'Enculturation: learning your own culture’s norms from childhood.',
    'Hofstede: individualism and collectivism, power distance, uncertainty avoidance.',
    ['They describe national averages, so the ecological fallacy is a risk.', { fill: C.tealDark }],
  ]);
}

function mini() {
  const o = [];
  o.push(box(40, 100, 820, 56, 'Claim: “people in country X prefer to work alone”', [], { fill: '#f6e4dc', edge: C.rust, anchor: 'middle', vmid: true }));
  const base = 440, k = 20;
  o.push(line(60, base, 290, base, C.ink, 3));
  [[80, 7.2, 'Country X', C.tealDark], [180, 5.4, 'Country Y', C.mustard]].forEach(([x, v, lab, col]) => {
    o.push(rect(x, base - v * k, 80, v * k, col, C.ink, 2.5));
    o.push(t(x + 40, base - v * k - 8, String(v), { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + 40, base + 24, lab, { size: 15, weight: 700, anchor: 'middle' }));
  });
  o.push(t(40, 190, 'Mean score out of 10', { size: 16, weight: 700 }));
  o.push(t(40, 211, '200 students per country', { size: 15, fill: C.muted }));
  o.push(t(40, 230, '(constructed example)', { size: 15, fill: C.muted }));
  const r = [
    ['Data analysis', 'X scored 1.8 higher on average. No SD or statistical test, so we cannot judge overlap or significance.'],
    ['Limitation', 'The sample is students, so “people in country X” overgeneralises. Ecological fallacy also applies.'],
    ['Bias', 'Questionnaire written in one language and translated: possible imposed etic.'],
  ];
  r.forEach(([a, c], i) => o.push(box(330, 176 + i * 100, 530, 88, a, [c])));
  o.push(box(40, 490, 820, 96, 'Better conclusion', ['Among these university students, those in country X reported a stronger preference for working alone, but the finding may not apply to others.'], { fill: C.cream, edge: C.olive }));
  return finish('Culture: checking a cross-cultural claim', o.join(''), 612, [
    'Same questionnaire, 200 students at a university in each country.',
    'Constructed for practice, not real data.',
  ]);
}

export const figures = [
  { name: '01-levels-and-research-problems', after: '## What the guide says', svg: levels(),
    alt: 'Three boxes show the levels psychologists consider: local culture, the culture a person is enculturated into, and global culture. Cultural diffusion leads to questions about globalisation and health, identity and relationships. Below, two research problems are named: the ecological fallacy and imposed etic bias.',
    caption: 'Three cultural levels, and the two research problems the guide names.' },
  { name: '02-areas-of-inquiry', after: '## Areas of inquiry in each context', svg: contexts(),
    alt: 'Four boxes list the areas of inquiry the guide prints for culture in the contexts of health and well-being, human development, human relationships, and learning and cognition.',
    caption: 'Areas of inquiry for the culture extension in each of the four contexts.' },
  { name: '03-etic-emic-berry', after: '## Tools you need from the content section', svg: tools(),
    alt: 'Etic means comparing cultures with the same measures and emic means studying a culture from the inside. An arrow from etic leads to imposed etic bias, where a measure from one culture is used as if it applied in another. Below are Berry’s four acculturation strategies: integration, assimilation, separation and marginalisation.',
    caption: 'Etic and emic approaches, imposed etic bias and Berry’s four strategies.' },
  { name: '04-checking-a-claim', after: '## A worked mini-analysis (constructed for practice)', svg: mini(),
    alt: 'A constructed example. Mean scores out of 10 for preference for working alone were 7.2 in country X and 5.4 in country Y. The claim that people in country X prefer to work alone is checked for data analysis, limitation of the sample and bias from translation, leading to a more careful conclusion about these university students.',
    caption: 'Checking a cross-cultural claim for data, sample and bias.' },
];
