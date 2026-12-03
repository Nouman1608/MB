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
export const slug = 'ib-dp-psychology-2027-concepts';

function f1() {
  return fin('The six concepts', [
    (y) => cards(40, y, [
      { w: 260, head: 'Bias', body: ['A limitation in objective thinking: seeing information through a "cognitive filter" of experience and preference.'], fill: '#f6e4dc', hc: C.rust },
      { w: 260, head: 'Causality', body: ['Cause-and-effect relationships. What does a method allow you to claim?'], fill: C.tealLight, hc: C.tealDark },
      { w: 260, head: 'Change', body: ['How behaviour can be altered and why it is hard, gradually or suddenly.'], fill: C.cream, hc: C.olive },
    ], 20),
    (y) => cards(40, y, [
      { w: 260, head: 'Measurement', body: ['Behaviour is hard to observe and measure objectively, so measurement depends on context and theory.'], fill: '#dfe9f6', hc: C.blue },
      { w: 260, head: 'Perspective', body: ['No single perspective explains behaviour fully: biological, cognitive and sociocultural.'], fill: C.tealLight, hc: C.tealDark },
      { w: 260, head: 'Responsibility', body: ['How psychologists treat participants and how they use research.'], fill: C.cream, hc: C.olive },
    ], 20),
    (y) => nt(40, y, 820, [
      'How concepts are assessed',
      'Paper 1 Section C (15 marks): two concept-based questions from different contexts, answer one. Markbands reward explained links between concepts and a reasoned conclusion.',
      'Paper 2 Section B (15 marks): an unseen research study discussed with regard to the concepts named, with specific references to the study.',
      'The guide recommends choosing three to four relevant concepts for each context.',
    ]),
  ]);
}

function f2() {
  return fin('Bias has three homes', [
    (y) => cards(40, y, [
      { w: 260, head: '1. In the research process', body: ['Researcher, participant, sampling, confirmation and publication bias.', 'Name the bias, then explain how it changed what was done or how results were read.'], fill: C.tealLight, hc: C.tealDark },
      { w: 260, head: '2. In theories and approaches', body: ['Biological determinism and reductionism are biases towards one perspective.', 'Gender bias and cultural bias can affect diagnosis, prevalence statistics and treatment in clinical psychology.'], fill: C.cream, hc: C.olive },
      { w: 260, head: '3. In everyday thinking', body: ['Cognitive biases such as anchoring, representativeness and availability affect decisions, especially when there is not enough time, information or motivation.'], fill: '#dfe9f6', hc: C.blue },
    ], 20),
    (y) => grid(40, y, [260, 560], ['Research bias', 'How it changes the picture'], [
      ['Researcher bias', 'A researcher who expects a result may treat groups differently.'],
      ['Sampling bias', 'A sample of volunteers may differ from the target population.'],
      ['Publication bias', 'Journals that mostly publish positive results give a distorted picture of the evidence.'],
    ]),
    (y) => nt(40, y, 820, [
      'Remember',
      'Creating controls for bias is part of good research.',
      'Bias can be implicit or explicit; it is not always deliberate.',
    ]),
  ]);
}

function f3() {
  return fin('Causality: what a method lets you claim', [
    (y) => {
      let s = '';
      // left: correlation
      s += panel(40, y, 400, 245, '#ffffff', C.panelEdge);
      s += label(60, y + 32, 'Correlation: a relationship, not a cause', { fill: C.rust, size: 16 });
      s += R(60, y + 140, 120, 50, C.cream, C.olive) + t(120, y + 171, 'Variable A', { size: 16, weight: 700, anchor: 'middle' });
      s += R(300, y + 140, 120, 50, C.cream, C.olive) + t(360, y + 171, 'Variable B', { size: 16, weight: 700, anchor: 'middle' });
      s += arrow(186, y + 156, 294, y + 156, { marker: 'ahR', color: C.rust, w: 3 });
      s += arrow(294, y + 176, 186, y + 176, { marker: 'ahR', color: C.rust, w: 3 });
      s += t(240, y + 210, 'A may cause B, or B may cause A', { size: 14, anchor: 'middle', fill: C.rust });
      s += t(240, y + 228, '(bidirectional ambiguity)', { size: 14, anchor: 'middle', fill: C.rust });
      s += R(150, y + 52, 180, 44, '#f6e4dc', C.rust) + t(240, y + 80, 'A third variable', { size: 16, weight: 700, anchor: 'middle' });
      s += arrow(190, y + 98, 130, y + 136, { color: C.muted, w: 2.5 });
      s += arrow(290, y + 98, 350, y + 136, { color: C.muted, w: 2.5 });
      s += t(240, y + 122, 'may explain both', { size: 14, anchor: 'middle', fill: C.muted });
      // right: experiment
      s += panel(460, y, 400, 245, '#ffffff', C.panelEdge);
      s += label(480, y + 32, 'True experiment: best placed for a causal claim', { fill: C.tealDark, size: 16 });
      s += R(480, y + 90, 150, 56, C.tealLight, C.tealDark) + tl(555, y + 114, ['Independent', 'variable'], { size: 15, weight: 700, anchor: 'middle' }, 19);
      s += R(690, y + 90, 150, 56, C.tealLight, C.tealDark) + tl(765, y + 114, ['Dependent', 'variable'], { size: 15, weight: 700, anchor: 'middle' }, 19);
      s += arrow(636, y + 118, 684, y + 118, { marker: 'ahT', color: C.tealDark, w: 3 });
      s += t(660, y + 84, 'manipulated, then measured', { size: 14, anchor: 'middle', fill: C.tealDark });
      s += tl(480, y + 184, wrap('Extraneous variables are controlled. Controls named in the guide: placebos, double-blind procedures and wait-listing.', 15, 360), { size: 15 }, 20);
      return { svg: s, h: 245 };
    },
    (y) => grid(40, y, [210, 610], ['Term', 'Meaning'], [
      ['Internal validity', 'Whether the study really shows what caused the change.'],
      ['External validity', 'Whether the finding generalises.'],
      ['Mundane realism', 'How close the task is to real life.'],
      ['Significance', 'How likely the result is if chance alone were operating. It does not show the effect is large or important.'],
    ]),
    (y) => nt(40, y, 820, [
      'Influence and interaction',
      'One factor may influence behaviour, but most behaviours come from several factors acting together.',
    ]),
  ]);
}

function f4() {
  return fin('One study, four concepts', [
    (y) => bar(40, y, 820, 'Constructed practice study: students already proud of their sleep habits answered an advert; they reported hours of sleep and their latest exam mark; more sleep was linked with higher marks, so the researchers concluded that sleep improves exam performance.', '#ffffff', C.panelEdge, 15),
    (y) => cards(40, y, [
      { w: 190, head: 'Bias', body: ['Self-selected sample from one group: sampling bias. Self-reported sleep may involve social desirability.'], fill: '#f6e4dc', hc: C.rust },
      { w: 190, head: 'Causality', body: ['Correlational. High marks might lead to less anxiety and more sleep, or conscientiousness might explain both. The conclusion goes beyond the design.'], fill: C.tealLight, hc: C.tealDark },
      { w: 190, head: 'Measurement', body: ['"Sleep" is operationalised as self-reported hours: indirect and less reliable than actigraphy or a sleep lab.'], fill: '#dfe9f6', hc: C.blue },
      { w: 190, head: 'Responsibility', body: ['If published as advice, the public should be told about the uncertainty.'], fill: C.cream, hc: C.olive },
    ], 20, { size: 14, lh: 19 }),
    (y) => nt(40, y, 820, [
      'The link between concepts',
      'Each concept raises a different question about the same study, and the answers support each other.',
      'That is the link between concepts the markbands reward.',
    ]),
  ]);
}

export const figures = [
  { name: '01-six-concepts', after: '## What a concept is, and how it is assessed', svg: f1(),
    alt: 'Six boxes summarise the concepts of bias, causality, change, measurement, perspective and responsibility. A note explains how concepts are assessed: Paper 1 Section C (15 marks) and Paper 2 Section B (15 marks) reward explained links between concepts.',
    caption: 'Six concepts, assessed through explained links between them.' },
  { name: '02-bias-three-homes', after: '## Bias', svg: f2(),
    alt: 'Three columns show where bias is found: in the research process, in theories and approaches, and in everyday thinking. A table gives how researcher bias, sampling bias and publication bias change the picture.',
    caption: 'Bias appears in research, in theories and in everyday thinking.' },
  { name: '03-causality-claims', after: '## Causality', svg: f3(),
    alt: 'Left: a correlation between variable A and variable B, where A may cause B or B may cause A (bidirectional ambiguity) and a third variable may explain both. Right: a true experiment, where an independent variable is manipulated and a dependent variable measured with extraneous variables controlled. A table defines internal validity, external validity, mundane realism and significance.',
    caption: 'A correlation shows a relationship; a true experiment is best placed to support a causal claim.' },
  { name: '04-worked-example-links', after: '## A worked example across concepts', svg: f4(),
    alt: 'A constructed practice study of sleep and exam marks is analysed through four concepts: bias (self-selected sample), causality (correlational, bidirectional ambiguity), measurement (self-reported hours) and responsibility (telling the public about uncertainty).',
    caption: 'Each concept raises a different question about the same study.' },
];
