// Figures for OCR A Level Mathematics H240, Statistical Sampling (2.01).
// Numbers are the lesson's own: bus users and a 200-person sample; cafe means 7.40 and 8.10;
// gym of 1200 members and a sample of 60.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-mathematics-h240-statistical-sampling';
const W = 900;

// small deterministic pseudo-random generator so the figure is reproducible
const rng = (seed) => () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);

// ---------- 1. Population, frame and sample ----------
function nested() {
  const o = [];
  const r = rng(7), cx = 450, cy = 310;
  o.push(`<ellipse cx="${cx}" cy="${cy}" rx="390" ry="170" fill="#eef3f2" stroke="${C.tealDark}" stroke-width="3.5"/>`);
  o.push(rect(250, 220, 400, 180, '#ffffff', C.olive, 3, 12));
  o.push(rect(250, 220, 400, 180, 'none', C.olive, 3, 12).replace('<rect', '<rect stroke-dasharray="10 7"'));
  const pts = [];
  for (let i = 0; i < 150; i++) {
    const a = r() * 2 * Math.PI, d = Math.sqrt(r());
    pts.push([cx + Math.cos(a) * 370 * d, cy + Math.sin(a) * 155 * d]);
  }
  let k = 0;
  pts.forEach(([x, y]) => {
    const inFrame = x > 258 && x < 642 && y > 228 && y < 392;
    const sampled = inFrame && k++ % 4 === 0;
    o.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${sampled ? 7 : 4}" fill="${sampled ? C.mustard : '#9fb5b0'}" stroke="${sampled ? C.ink : 'none'}" stroke-width="2"/>`);
  });
  o.push(t(cx, 118, 'Population: all adults who used the town’s buses last month', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(cx, 422, 'Sampling frame: records of registered travel-card holders', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(dot(140, 512, C.mustard, 8));
  o.push(t(158, 518, 'Sample: the 200 bus users interviewed', { size: 17, weight: 700 }));
  o.push(dot(560, 512, '#9fb5b0', 5));
  o.push(t(574, 518, 'members not sampled', { size: 17 }));
  const n = note(60, 545, 780, [
    'People outside the frame (no travel card) cannot be sampled, however carefully you draw it.',
    'The population must match the question: name the group, the place and the time.',
    ['A census observes every member; sampling is used when that is too costly, slow or destructive.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 545 + n.height + 40, 'Population, sampling frame and sample', o.join('\n'));
}

// ---------- 2. Variability versus bias ----------
function biasVar() {
  const o = [];
  const rows = [
    ['Random sample, n = 50', 'estimates scatter by chance: 7.40, 8.10', [395, 505, 430, 540, 380, 480], C.blue, 'Variability: a larger sample would scatter less'],
    ['Random sample, n = 500', 'estimates sit close to the true mean', [435, 462, 448, 470, 442, 455], C.tealDark, 'Variability falls as the sample grows'],
    ['Biased method: lunchtime only, n = 500', 'tight, but consistently too high', [598, 612, 604, 620, 596, 608], C.rust, 'Bias: a larger sample does not help'],
  ];
  const tx = 450;
  rows.forEach(([name, sub, xs, col, verdict], i) => {
    const y = 150 + i * 150;
    o.push(t(60, y - 22, name, { size: 19, weight: 700, fill: col }));
    o.push(t(60, y + 2, sub, { size: 15, fill: C.muted }));
    o.push(line(60, y + 60, 840, y + 60, C.ink, 3));
    xs.forEach((x, j) => o.push(dot(x, y + 60 + (j % 2 ? -18 : 0), col, 9)));
    o.push(dash(tx, y + 20, tx, y + 84, C.ink, 3));
    o.push(t(840, y + 112, verdict, { size: 15, weight: 700, anchor: 'end', fill: col }));
  });
  o.push(t(tx, 126, 'true population mean (dashed)', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(450, 588, 'estimated mean spend per customer', { size: 15, fill: C.muted, anchor: 'middle', italic: true }));
  const n = note(60, 620, 780, [
    'Variability is chance: each random sample holds different members; use a larger sample.',
    ['Bias is a method that systematically favours some members. The cure is to change the method.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 620 + n.height + 40, 'Sampling variability is not bias', o.join('\n'));
}

// ---------- 3. Taking a simple random sample ----------
function srs() {
  const o = [];
  const steps = [['1', ['Number the', 'frame'], '0001 to 1200'], ['2', ['Generate', 'random numbers'], 'calculator or tables'], ['3', ['Reject out-of-range', 'numbers and repeats'], 'no replacement'], ['4', ['Continue until', 'n are chosen'], 'here n = 60']];
  steps.forEach(([n, a, b], i) => {
    const x = 50 + i * 205;
    o.push(rect(x, 110, 190, 130, C.tealLight, C.tealDark, 3, 14));
    o.push(`<circle cx="${x + 30}" cy="140" r="18" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(x + 30, 147, n, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(x + 95, 174, a[0], { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(x + 95, 194, a[1], { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(x + 95, 224, b, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 290, 'Example draw from a gym of 1200 members:', { size: 19, weight: 700, anchor: 'middle' }));
  const draws = [['0457', 'keep', true], ['1893', 'out of range: reject', false], ['0731', 'keep', true], ['0457', 'repeat: reject', false], ['1102', 'keep', true]];
  draws.forEach(([num, why, ok], i) => {
    const x = 50 + i * 165, edge = ok ? C.tealDark : C.rust;
    o.push(rect(x, 320, 150, 84, ok ? C.tealLight : '#f7e1d6', edge, 3, 12));
    o.push(t(x + 75, 362, num, { size: 28, weight: 700, anchor: 'middle' }));
    o.push(t(x + 75, 390, why, { size: 15, weight: 700, anchor: 'middle', fill: edge }));
  });
  const n = note(50, 440, 800, [
    'Every possible sample of the chosen size is equally likely.',
    'So every member has the same chance. Needs a complete, up-to-date frame; free from selection bias.',
    ['Say each step: frame, numbering, random numbers, and the rule for rejects.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'How to take a simple random sample', o.join('\n'));
}

// ---------- 4. Methods to critique ----------
function methods() {
  const o = [];
  const grid = (px, py, fn) => {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      const i = r * 8 + c, x = px + 50 + c * 38, y = py + 62 + r * 34;
      const s = fn(r, c, i);
      o.push(`<circle cx="${x}" cy="${y}" r="${s.sel ? 11 : 8}" fill="${s.fill ?? '#9fb5b0'}" stroke="${s.sel ? C.ink : 'none'}" stroke-width="3"/>`);
    }
  };
  const P = [[40, 100], [460, 100], [40, 390], [460, 390]];
  const titles = ['Systematic: every kth member', 'Stratified: random sample from each group', 'Cluster: whole clusters chosen at random', 'Quota: interviewer fills set numbers'];
  const crit = ['A pattern in the list can line up with k', 'Needs every member’s group on the frame', 'Chosen clusters may not be typical', 'Interviewer’s choice is not random'];
  P.forEach(([px, py], i) => {
    o.push(rect(px, py, 400, 250, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(px + 200, py + 30, titles[i], { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(px + 200, py + 232, crit[i], { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  });
  // systematic: every 5th from a random start (2)
  grid(...P[0], (r, c, i) => ({ sel: i % 5 === 2, fill: i % 5 === 2 ? C.mustard : undefined }));
  // stratified: groups by column band, proportional picks
  const strata = [[0, 1, '#b5d3cf'], [2, 4, '#efdfa8'], [5, 7, '#f0c4ae']];
  const picked = new Set([1, 8 + 0, 8 + 3, 16 + 2, 16 + 4, 24 + 5, 24 + 6, 16 + 7]);
  grid(...P[1], (r, c, i) => ({ sel: picked.has(i), fill: strata.find(([a, b]) => c >= a && c <= b)[2] }));
  // cluster: four clusters of 2 columns, two chosen
  const [cpx, cpy] = P[2];
  for (let k = 0; k < 4; k++) o.push(rect(cpx + 50 + k * 76 - 20, cpy + 62 - 24, 78, 148, 'none', k === 0 || k === 2 ? C.tealDark : C.panelEdge, k === 0 || k === 2 ? 3.5 : 2, 10));
  grid(cpx, cpy, (r, c) => ({ sel: [0, 2].includes(Math.floor(c / 2)), fill: [0, 2].includes(Math.floor(c / 2)) ? C.mustard : undefined }));
  // quota: easy-to-reach members chosen (left columns)
  grid(...P[3], (r, c) => ({ sel: c < 2, fill: c < 2 ? C.mustard : undefined }));
  return svg(W, 680, 'Sampling methods you must be able to critique', o.join('\n'));
}

export const figures = [
  { name: '01-population-frame-sample', after: '## The vocabulary, used precisely', svg: nested(),
    alt: 'A large oval labelled population, all adults who used the town buses last month, containing a dashed rectangle labelled sampling frame, the registered travel-card holders. Some people sit outside the frame and cannot be sampled. Highlighted dots inside the frame are the 200 bus users interviewed, the sample.',
    caption: 'The sample comes from the frame, which may not cover the whole population.' },
  { name: '02-variability-vs-bias', after: '### Bias is not the same as variability', svg: biasVar(),
    alt: 'Three number lines of estimated mean spend with a dashed true mean. Random samples of 50 scatter widely around it; random samples of 500 cluster close to it; a biased lunchtime-only sample of 500 is tightly grouped but consistently too high. A larger sample reduces variability but does not remove bias.',
    caption: 'A larger sample reduces variability, not bias.' },
  { name: '03-simple-random-sample', after: '### Simple random sampling', svg: srs(),
    alt: 'Four steps for a simple random sample: number the sampling frame, generate random numbers, reject out-of-range numbers and repeats, and continue until the sample size is reached. An example draw from a gym of 1200 members keeps 0457, rejects 1893 as out of range, keeps 0731, rejects the repeat 0457, and keeps 1102.',
    caption: 'Number the frame, draw random numbers, reject out-of-range values and repeats.' },
  { name: '04-methods-to-critique', after: '## Methods to critique (not carry out)', svg: methods(),
    alt: 'Four panels of dots representing a population. Systematic sampling picks every fifth member, and a pattern in the list can line up with the step. Stratified sampling takes a random sample from each group. Cluster sampling picks whole clusters at random, which may not be typical. Quota sampling lets the interviewer fill set numbers, which is not random.',
    caption: 'Systematic, stratified, cluster and quota sampling: know the critique point for each.' },
];
