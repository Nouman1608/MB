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
export const slug = 'ib-dp-psychology-2027-hl-extension-technology';

function difficulties() {
  const o = [];
  const d = [
    ['Isolating variables', 'Hard under natural conditions: heavy users differ in many other ways.'],
    ['Sampling bias', 'Volunteer or student samples limit generalisability.'],
    ['Correlational designs', 'Bidirectional ambiguity when interpreting findings.'],
    ['Researcher and confirmation bias', 'Especially in action research in schools.'],
    ['Publication bias and funding', 'The topic is new; questions about who funds the research.'],
    ['Not replicated', 'Findings from various studies have not been replicated: the replication crisis.'],
  ];
  d.forEach(([a, c], i) => o.push(box(40 + (i % 2) * 430, 100 + Math.floor(i / 2) * 130, 390, 112, a, [c], { fill: i === 5 ? C.cream : C.tealLight, edge: i === 5 ? C.olive : C.tealDark })));
  return finish('Technology: difficulties of studying it', o.join(''), 505, [
    'Researchers may assume positive or negative effects before they start.',
    'Technology links to change, perspective and responsibility.',
    ['Always note the design behind each example.', { fill: C.tealDark }],
  ]);
}

function studies() {
  const o = [];
  const cols = [[40, 200], [240, 400], [640, 220]];
  ['Study', 'What was reported', 'Caution or note'].forEach((h, i) => o.push(box(cols[i][0], 100, cols[i][1], 38, h, [], { fill: C.tealDark, edge: C.tealDark, tfill: '#ffffff', pad: 8, tsize: 16 })));
  const r = [
    ['Twenge and colleagues (2018)', 'Large national surveys of adolescents: higher screen time associated with lower psychological well-being.', 'Correlational'],
    ['Orben and Przybylski (2019)', 'Specification curve analysis of large datasets: technology use explained about 0.4 per cent of variation in well-being.', 'Correlational; analysis choices and effect size change the conclusion'],
    ['Kramer, Guillory and Hancock (2014)', 'News feeds of roughly 689,000 Facebook users altered for a week: small shifts in the emotional tone of their own posts.', 'Very small effects; indirect measure; no informed consent or debrief'],
    ['Sparrow, Liu and Wegner (2011)', 'When people expect information to be available on a computer, they remember where to find it rather than the information itself.', 'Learning and cognition example'],
    ['Ward and colleagues (2017)', 'Mere presence of one’s smartphone reduced available cognitive capacity in a lab setting.', 'Replication attempts mixed'],
  ];
  r.forEach((row, j) => row.forEach((c, i) => o.push(box(cols[i][0], 144 + j * 104, cols[i][1], 98, i === 0 ? c : '', i === 0 ? [] : [c], { fill: i === 0 ? C.cream : '#fff', edge: i === 0 ? C.olive : i === 2 ? C.rust : C.tealDark, size: 15, tsize: 15, pad: 10 }))));
  return finish('Technology: example evidence and its limits', o.join(''), 680, [
    'These are examples; select ones you know well and note the design.',
    ['Both screen-time studies are correlational, with very different effect sizes.', { fill: C.tealDark }],
  ]);
}

function mini() {
  const o = [];
  o.push(box(40, 120, 260, 108, 'App use', ['Hours per day on a video-sharing app (self-report)'], { anchor: 'middle', vmid: true, size: 15 }));
  o.push(box(600, 120, 260, 100, 'Sleep quality', ['Scale from 0 to 21, higher = worse (self-report)'], { anchor: 'middle', vmid: true, fill: C.cream, edge: C.olive, size: 15 }));
  o.push(arrow(304, 150, 596, 150, { color: C.rust, marker: 'ahR' }));
  o.push(t(450, 138, 'Claim: “the app damages sleep”', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(arrow(596, 192, 304, 192, { color: C.blue, marker: 'ah' }));
  o.push(t(450, 216, 'Or poor sleepers turn to the app', { size: 15, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(box(330, 290, 240, 66, 'Anxiety may cause both', [], { anchor: 'middle', vmid: true, fill: '#fff', edge: C.tealDark }));
  o.push(arrow(380, 288, 200, 224, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(520, 288, 700, 224, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(40, 392, 400, 130, 'What the data show', ['r = +0.45 in 500 teenagers: a moderate positive correlation, so more app use goes with worse sleep.']));
  o.push(box(460, 392, 400, 130, 'What they do not show', ['Direction or cause. Bidirectional ambiguity; a third variable. Both measures are self-reported.'], { fill: '#f6e4dc', edge: C.rust }));
  o.push(box(40, 540, 820, 96, 'Better conclusion', ['Among these teenagers, heavier use was moderately related to poorer reported sleep; an experiment or longitudinal study would be needed to test cause.'], { fill: C.cream, edge: C.olive }));
  return finish('Technology: checking a correlation claim', o.join(''), 660, [
    'Constructed for practice: 500 teenagers surveyed.',
    'Correlation, measurement and causality all matter in the answer.',
  ]);
}

export const figures = [
  { name: '01-research-difficulties', after: '## What the guide says', svg: difficulties(),
    alt: 'Six boxes list difficulties of studying technology: isolating variables, sampling bias, correlational designs with bidirectional ambiguity, researcher and confirmation bias, publication bias and funding, and findings that have not been replicated.',
    caption: 'Six difficulties the guide lists when studying technology.' },
  { name: '02-example-evidence', after: '## Example evidence by context', svg: studies(),
    alt: 'A table-style diagram of five example studies on technology: Twenge and colleagues 2018, Orben and Przybylski 2019, Kramer, Guillory and Hancock 2014, Sparrow, Liu and Wegner 2011, and Ward and colleagues 2017, each with what was reported and a caution about design or replication.',
    caption: 'Example studies on technology, each with a caution about the design.' },
  { name: '03-checking-a-correlation', after: '## Worked mini-analysis (constructed for practice)', svg: mini(),
    alt: 'A constructed example with 500 teenagers: app use and poor sleep have a moderate positive correlation, r = +0.45. Arrows show three possible explanations: app use harming sleep, poor sleepers turning to the app, or anxiety causing both. The data show a moderate relationship but not direction or cause.',
    caption: 'A correlation of +0.45 does not show that the app damages sleep.' },
];
