// Figures for Edexcel IGCSE Biology 4BI1, Selective breeding (5.10, 5.11). Numbers are the lesson's own:
// mean milk yield 5000, 5300, 5620, 5960 litres per cow; +960 litres, 19.2%, 320 per generation.
// Derived (exact subtraction): increases of 300, 320 and 340 litres between generations.
import { C, svg, t, arrow, path } from '../style.mjs';
import { axes, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-igcse-biology-4bi1-selective-breeding';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
function card(x, y, w, h, head, body, fill, edge, n = 28) {
  return rect(x, y, w, h, fill, edge, 3.5, 14) + t(x + w / 2, y + 30, head, { size: 18, weight: 700, anchor: 'middle', fill: edge }) +
    lines(x + w / 2, y + 58, wrap(body, n), { size: 14, anchor: 'middle' }, 19);
}

// ---------- 1. The four steps ----------
function steps() {
  const o = [];
  const xs = [40, 253, 466, 679], w = 181, y = 120, h = 160;
  const st = [
    ['1. Decide', 'the characteristic wanted, for example high milk yield or resistance to a disease'],
    ['2. Select', 'the individuals that show it most strongly, to be the parents'],
    ['3. Breed', 'the selected parents together'],
    ['4. Select again', 'the offspring that show it best, and breed them together'],
  ];
  st.forEach(([hd, d], i) => {
    o.push(card(xs[i], y, w, h, hd, d, i === 3 ? C.cream : C.tealLight, i === 3 ? C.olive : C.tealDark, 20));
    if (i < 3) o.push(arrow(xs[i] + w + 3, y + h / 2, xs[i + 1] - 3, y + h / 2, { w: 3 }));
  });
  o.push(path(`M${xs[3] + w / 2},${y + h + 4} L${xs[3] + w / 2},${y + h + 44} L${xs[2] + w / 2},${y + h + 44} L${xs[2] + w / 2},${y + h + 6}`, { stroke: C.olive, w: 3.5, extra: 'marker-end="url(#ahO)"' }));
  o.push(t((xs[2] + xs[3] + w) / 2, y + h + 70, 'repeat for many generations', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  const n = note(40, 360, 820, [
    'Over time the average value of the characteristic shifts in the chosen direction.',
    'Plants: control cross-pollination, collect the seeds, grow them next season, choose the best again.',
    ['Four ideas earn the marks: name the characteristic, select, breed, repeat.', { fill: C.tealDark }],
  ]);
  return svg(W, 360 + n.height + 40, 'The four steps of selective breeding', o.join('\n') + n.svg);
}

// ---------- 2. Milk yield over generations ----------
function milk() {
  const o = [];
  const x0 = 100, y0 = 400, k = 0.047;
  o.push(axes(x0, y0, 480, 290, '', 'Mean milk yield (litres per cow per year)'));
  o.push(t(340, y0 + 52, 'Generation of selective breeding', { size: 18, weight: 700, anchor: 'middle' }));
  [0, 2000, 4000, 6000].forEach((v) => o.push(t(x0 - 10, y0 - v * k + 5, String(v), { size: 14, anchor: 'end', fill: C.muted })));
  const vals = [5000, 5300, 5620, 5960];
  vals.forEach((v, i) => {
    const cx = 170 + i * 110, last = i === 3;
    o.push(rect(cx - 36, y0 - v * k, 72, v * k, last ? C.cream : C.tealLight, last ? C.olive : C.tealDark, 3, 4));
    o.push(t(cx, y0 - v * k - 10, String(v), { size: 18, weight: 700, anchor: 'middle', fill: last ? C.olive : C.tealDark }));
    o.push(t(cx, y0 + 26, i === 0 ? 'start' : String(i), { size: 16, weight: 700, anchor: 'middle' }));
  });
  o.push(rect(630, 130, 230, 120, C.cream, C.olive, 3, 14));
  o.push(t(745, 160, 'Percentage increase', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(745, 190, '960 ÷ 5000 × 100', { size: 15, anchor: 'middle' }));
  o.push(t(745, 224, '= 19.2%', { size: 24, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(rect(630, 270, 230, 120, C.tealLight, C.tealDark, 3, 14));
  o.push(t(745, 300, 'Mean increase per generation', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(745, 330, '960 ÷ 3', { size: 15, anchor: 'middle' }));
  o.push(t(745, 366, '= 320 litres', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(40, 480, 820, [
    'Total increase = 5960 − 5000 = 960 litres over three generations.',
    'Percentage change: divide by the original. Mean change: divide by the generations.',
    ['The herd’s mean yield rose by 19.2%, an average of 320 litres per generation.', { fill: C.tealDark }],
  ]);
  return svg(W, 480 + n.height + 40, 'Dairy herd: mean milk yield after selective breeding', o.join('\n') + n.svg);
}

// ---------- 3. Why it works, and how it differs from natural selection ----------
function why() {
  const o = [];
  const xs = [40, 335, 630], w = 230, y = 110, h = 150;
  const fs = [
    ['1. Variation', 'Individuals of a species differ: some wheat plants give more grain, some cows more milk', C.cream, C.olive],
    ['2. Genes', 'Much of this variation is caused by genes, which pass from parents to offspring', C.tealLight, C.tealDark],
    ['3. Breed the best', 'Breeding the best together makes offspring more likely to inherit the genes for it', '#e2efd5', '#3f6b2a'],
  ];
  fs.forEach(([hd, d, fill, edge], i) => {
    o.push(card(xs[i], y, w, h, hd, d, fill, edge, 26));
    if (i < 2) o.push(arrow(xs[i] + w + 3, y + h / 2, xs[i + 1] - 3, y + h / 2, { w: 3 }));
  });
  o.push(t(450, 306, 'Who decides which organisms breed?', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(card(40, 322, 395, 130, 'Natural selection', 'The environment decides which organisms survive and reproduce', '#dfe9f6', C.blue, 40));
  o.push(card(465, 322, 395, 130, 'Selective breeding', 'Humans decide. They choose characteristics useful to humans, not necessarily those that help survival in the wild', C.cream, C.olive, 40));
  const n = note(40, 480, 820, [
    'Selective breeding is also called artificial selection.',
    'It needs no special equipment: humans simply choose the parents.',
    ['Say “humans choose the parents”, not “the environment selects”.', { fill: C.tealDark }],
  ]);
  return svg(W, 480 + n.height + 40, 'Why selective breeding works', o.join('\n') + n.svg);
}

// ---------- 4. Advantages and disadvantages ----------
function proscons() {
  const o = [];
  const adv = ['Higher yield from the same area or number of animals', 'Better quality: tender meat, flavour, more nutritious crops', 'Disease resistance: lower losses, fewer chemicals', 'No special equipment: simply choose the parents'];
  const dis = ['Slow: it takes many generations', 'Less genetic variation: fewer different alleles', 'Inbreeding can bring out harmful recessive alleles', 'Choosing one trait can reduce another, for example illness with very high milk yield'];
  const col = (x, title, items, fill, edge) => {
    o.push(rect(x, 105, 400, 250, fill, edge, 3.5, 14));
    o.push(t(x + 200, 140, title, { size: 21, weight: 700, anchor: 'middle', fill: edge }));
    let yy = 176;
    items.forEach((s) => {
      const a = wrap(s, 42);
      o.push(`<circle cx="${x + 24}" cy="${yy - 5}" r="5" fill="${edge}"/>`);
      o.push(lines(x + 40, yy, a, { size: 15 }, 18));
      yy += a.length * 18 + 12;
    });
  };
  col(40, 'Advantages', adv, '#e2efd5', '#3f6b2a');
  col(460, 'Disadvantages', dis, '#f3d9c8', C.rust);
  o.push(rect(40, 375, 820, 100, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(60, 403, 'Evaluate: planting only one high-yield wheat variety', { size: 17, weight: 700 }));
  o.push(lines(60, 432, ['Benefit: the greatest harvest in a normal year.'], { size: 15 }));
  o.push(lines(60, 456, ['Risk: the plants are genetically similar, so a new disease could destroy the whole crop.'], { size: 15 }));
  const n = note(40, 495, 820, [
    'Conclusion: good for yield in the short term, but risky.',
    'Growing more than one variety, or keeping some variation, would reduce the risk.',
  ]);
  return svg(W, 495 + n.height + 40, 'Selective breeding: advantages and disadvantages', o.join('\n') + n.svg);
}

export const figures = [
  { name: '01-four-steps', after: '## The steps of selective breeding', svg: steps(),
    alt: 'Four steps: decide the characteristic, select parents, breed them, select the best offspring and repeat for many generations.',
    caption: 'The four steps of selective breeding, repeated over many generations.' },
  { name: '02-why-it-works', after: '## The idea behind selective breeding', svg: why(),
    alt: 'Variation, genes and breeding the best, then a comparison of natural selection decided by the environment and selective breeding decided by humans.',
    caption: 'Why selective breeding works, and who decides in natural selection and in selective breeding.' },
  { name: '03-milk-yield', after: '### Worked example 3: calculating improvement', svg: milk(),
    alt: 'Bar chart of mean milk yield rising from 5000 litres to 5300, 5620 and 5960 litres over three generations.',
    caption: 'Mean milk yield over three generations: a 19.2% increase, 320 litres per generation on average.' },
  { name: '04-pros-cons', after: '## Advantages and disadvantages', svg: proscons(),
    alt: 'Two columns listing the advantages and disadvantages of selective breeding, with an evaluation of growing one wheat variety.',
    caption: 'Advantages and disadvantages of selective breeding, with the one-variety wheat evaluation.' },
];
