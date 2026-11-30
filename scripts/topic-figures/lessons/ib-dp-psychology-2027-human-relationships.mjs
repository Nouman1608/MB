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
export const slug = 'ib-dp-psychology-2027-human-relationships';

function aspects() {
  const o = [];
  o.push(box(250, 100, 400, 56, 'Human relationships', [], { fill: C.cream, edge: C.olive, anchor: 'middle', vmid: true, tsize: 20 }));
  o.push(line(450, 158, 450, 176, C.ink, 3));
  o.push(line(240, 176, 660, 176, C.ink, 3));
  o.push(arrow(240, 176, 240, 204, { color: C.ink }));
  o.push(arrow(660, 176, 660, 204, { color: C.ink }));
  o.push(box(40, 208, 400, 88, 'Group behaviour', ['How a person becomes part of a group and how groups shape behaviour'], { anchor: 'middle', vmid: true, size: 15 }));
  o.push(box(460, 208, 400, 88, 'Interpersonal relationships', ['How relationships develop and what influences them'], { anchor: 'middle', vmid: true, size: 15, fill: C.cream, edge: C.olive }));
  ['Acculturation', 'Compliance techniques', 'Conformity', 'Cultural dimensions', 'Social identity theory', 'Social learning'].forEach((s, i) => o.push(box(40, 308 + i * 50, 400, 42, s, [], { fill: '#fff', edge: C.tealDark, anchor: 'middle', vmid: true, tsize: 16 })));
  ['Chemical messengers', 'Cognitive explanations', 'Communication and language', 'Strategies for improving relationships'].forEach((s, i) => o.push(box(460, 308 + i * 50, 400, 42, s, [], { fill: '#fff', edge: C.olive, anchor: 'middle', vmid: true, tsize: 16 })));
  o.push(box(460, 508, 400, 92, 'Choose one or more', ['Social relationships, or interpersonal conflict and aggression'], { fill: C.cream, edge: C.olive, anchor: 'middle', vmid: true, size: 15 }));
  return finish('Human relationships: the two aspects', o.join(''), 632, [
    'The sub-headings are for convenience and are not used to form exam questions.',
    'A question names a context and draws on the content terms and concepts.',
  ]);
}

function papers() {
  const o = [];
  o.push(panel(40, 100, 500, 470, '#fff', C.tealDark));
  o.push(t(60, 134, 'Paper 1 (35 marks)', { size: 20, weight: 700 }));
  o.push(box(60, 150, 460, 120, 'Section A (8 marks)', ['Two compulsory short-answer questions on content from two of the three approaches. No context is specified.'], { size: 15 }));
  o.push(box(60, 284, 460, 136, 'Section B (12 marks)', ['Two compulsory questions applying content to an unseen situation, each based on one of the four contexts.'], { size: 15 }));
  o.push(box(60, 434, 460, 120, 'Section C (15 marks)', ['Two concept-based extended response questions from different contexts: answer one.'], { size: 15, fill: C.cream, edge: C.olive }));
  o.push(panel(560, 100, 300, 300, '#fff', C.tealDark));
  o.push(t(580, 134, 'Paper 2 (35 marks)', { size: 20, weight: 700 }));
  o.push(box(580, 150, 260, 100, 'Section A', ['Four compulsory questions on the class practicals.'], { size: 15 }));
  o.push(box(580, 262, 260, 124, 'Section B', ['Evaluate an unseen research study with regard to two or more concepts.'], { size: 15 }));
  o.push(panel(560, 420, 300, 150, '#fff', C.olive));
  o.push(t(580, 454, 'Paper 3 (HL only)', { size: 20, weight: 700 }));
  o.push(box(580, 470, 260, 86, '', ['Source-based questions using the HL extensions.'], { size: 15, fill: C.cream, edge: C.olive }));
  return finish('How the context is assessed', o.join(''), 595, [
    'Section C: study detail is not assessed; use studies as evidence.',
    'Paper 2 Section A focuses on the research method, not the context.',
    ['A human relationships example is possible in Papers 1, 2 and 3.', { fill: C.tealDark }],
  ]);
}

function plan() {
  const o = [];
  const s = [
    ['Decode the question', 'Underline the command word and the named concepts.'],
    ['Choose three to four concepts', 'Use the concepts the question names; add one or two only where they sharpen the argument.'],
    ['Pick evidence that does work', 'Make a claim, not just a description; say what it shows and how strong it is.'],
    ['Argue in paragraphs', ''],
    ['Finish with a conclusion that weighs the evidence', 'Say which factor, explanation or strategy is most convincing, and under which conditions.'],
  ];
  s.forEach(([a, c], i) => {
    const y = 100 + i * 96;
    o.push(badge(66, y + 40, 22, String(i + 1), i === 4 ? C.mustard : C.teal));
    const w = i === 3 ? 330 : 740;
    o.push(box(110, y, w, 88, a, c ? [c] : [], { fill: i === 4 ? C.cream : C.tealLight, edge: i === 4 ? C.olive : C.tealDark, size: 15, tsize: 16 }));
  });
  ['Claim', 'Evidence', 'Evaluation', 'Concept link'].forEach((s2, i) => {
    o.push(box(456 + i * 100, 388, 94, 88, s2, [], { fill: '#fff', edge: C.tealDark, anchor: 'middle', vmid: true, tsize: 14, pad: 6 }));
  });
  return finish('Paper 1 Section C: a reliable plan', o.join(''), 612, [
    'The 15-mark markband rewards five things: demands of the question,',
    'explained knowledge of content and concepts, critical analysis,',
    ['links between concepts and a reasoned conclusion.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-two-aspects', after: '## What the guide says the context is about', svg: aspects(),
    alt: 'A tree diagram: the human relationships context splits into group behaviour (acculturation, compliance techniques, conformity, cultural dimensions, social identity theory, social learning) and interpersonal relationships (chemical messengers, cognitive explanations, communication and language, strategies for improving relationships), where one or more of social relationships or interpersonal conflict and aggression is studied.',
    caption: 'The two aspects of the human relationships context and their areas of study.' },
  { name: '02-assessment-structure', after: '## How the context is assessed', svg: papers(),
    alt: 'Boxes show the assessment structure: Paper 1 (35 marks) with Section A (8 marks), Section B (12 marks) and Section C (15 marks); Paper 2 (35 marks) with Section A on class practicals and Section B evaluating an unseen study; and Paper 3, HL only, using the HL extensions.',
    caption: 'How Papers 1, 2 and 3 assess the context.' },
  { name: '03-section-c-plan', after: '## How to approach the extended response (Paper 1 Section C)', svg: plan(),
    alt: 'Five numbered steps for a Paper 1 Section C answer: decode the question, choose three to four concepts, pick evidence that does work, argue in paragraphs with a claim, evidence, evaluation and concept link, and finish with a conclusion that weighs the evidence.',
    caption: 'A five-step plan for the 15-mark extended response.' },
];
