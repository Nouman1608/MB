// Figures for OxfordAQA IGCSE Biology 9201, Genetic disorders. Numbers are the lesson's own (invented families in the lesson).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-genetic-disorders';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };
const ST = { aff: ['#f3d9c8', C.rust], car: ['#f2e7b8', C.olive], un: [C.tealLight, C.tealDark] };

// ---------- 1. Punnett squares ----------
function punnett() {
  const o = [];
  const sq = (px, title, p1, p2, g1, g2, cells, res) => {
    o.push(rect(px, 108, 260, 296, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(px + 130, 138, title, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(px + 130, 160, `${p1} × ${p2}`, { size: 15, anchor: 'middle', fill: C.muted }));
    const x0 = px + 70, y0 = 206;
    g2.forEach((g, i) => o.push(t(x0 + 40 + i * 80, 196, g, { size: 18, weight: 700, anchor: 'middle' })));
    o.push(t(x0 + 80, 180, 'Parent 2 gametes', { size: 12, anchor: 'middle', fill: C.muted }));
    g1.forEach((g, i) => o.push(t(x0 - 14, y0 + 36 + i * 60, g, { size: 18, weight: 700, anchor: 'end' })));
    o.push(t(px + 10, 186, 'Parent 1', { size: 12, fill: C.muted }));
    o.push(t(px + 10, 200, 'gametes', { size: 12, fill: C.muted }));
    cells.forEach(([g, st], i) => {
      const [fill, edge] = ST[st];
      const cx = x0 + (i % 2) * 80, cy = y0 + Math.floor(i / 2) * 60;
      o.push(rect(cx, cy, 80, 60, fill, edge, 3, 6));
      o.push(t(cx + 40, cy + 38, g, { size: 20, weight: 700, anchor: 'middle' }));
    });
    o.push(lines(px + 130, 372, res, { size: 15, anchor: 'middle', weight: 700 }, 21));
  };
  sq(40, 'Polydactyly', 'Dd (affected)', 'dd', ['D', 'd'], ['d', 'd'], [['Dd', 'aff'], ['Dd', 'aff'], ['dd', 'un'], ['dd', 'un']], ['Affected child: 2/4 = 1/2']);
  sq(320, 'Cystic fibrosis', 'Cc carrier', 'Cc carrier', ['C', 'c'], ['C', 'c'], [['CC', 'un'], ['Cc', 'car'], ['Cc', 'car'], ['cc', 'aff']], ['Affected child (cc): 1/4']);
  sq(600, 'Sickle cell anaemia', 'Hh carrier', 'hh affected', ['H', 'h'], ['h', 'h'], [['Hh', 'car'], ['Hh', 'car'], ['hh', 'aff'], ['hh', 'aff']], ['Affected 1/2, carrier 1/2']);
  [['aff', 'Affected'], ['car', 'Carrier (not affected)'], ['un', 'Unaffected']].forEach(([k, s], i) => {
    const lx = 60 + i * 270;
    o.push(rect(lx, 424, 20, 20, ST[k][0], ST[k][1], 2.5, 4));
    o.push(t(lx + 30, 440, s, { size: 15 }));
  });
  return fin(o, 462, [
    'Each probability is for each child separately, not a guarantee for a family.',
    'Dominant allele: capital letter. Recessive allele: the same letter in lower case.',
    ['A carrier has one copy of a recessive allele: not affected, but can pass it on.', { fill: C.tealDark }],
  ], 'Genetic diagrams for three disorders');
}

// ---------- 2. Probability of three children ----------
function prob() {
  const o = [];
  o.push(t(450, 116, 'Two carriers (Cc × Cc): each child has a 3/4 chance of being unaffected', { size: 17, weight: 700, anchor: 'middle' }));
  [0, 1, 2].forEach((i) => {
    const cx = 200 + i * 250;
    o.push(`<circle cx="${cx}" cy="176" r="22" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3.5"/>`);
    o.push(t(cx, 183, '3/4', { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(cx, 222, 'child ' + (i + 1) + ' not affected', { size: 14, anchor: 'middle', fill: C.muted }));
    if (i < 2) o.push(t(cx + 125, 184, '×', { size: 26, weight: 700, anchor: 'middle' }));
  });
  o.push(t(450, 270, 'None of three affected: (3/4)³ = 27/64 = 0.42', { size: 18, weight: 700, anchor: 'middle' }));
  const x0 = 130, w = 640, wa = w * 27 / 64;
  o.push(rect(x0, 292, wa, 54, C.tealLight, C.tealDark, 3, 4));
  o.push(rect(x0 + wa, 292, w - wa, 54, '#f3d9c8', C.rust, 3, 4));
  o.push(t(x0 + wa / 2, 326, '27/64 = 0.42', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + wa + (w - wa) / 2, 326, '37/64 = 0.58', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + wa / 2, 370, 'no child affected', { size: 15, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(t(x0 + wa + (w - wa) / 2, 370, 'at least one affected: 1 − 27/64', { size: 15, anchor: 'middle', fill: C.rust, weight: 700 }));
  return fin(o, 410, [
    'The births are independent, so we multiply the probabilities.',
    'One child: 1/4. Yet three children are more likely than not to include an affected child.',
    ['Adding the probabilities, instead of multiplying, is a common mistake.', { fill: C.tealDark }],
  ], 'A family of three: carrier parents');
}

// ---------- 3. Inheritance pattern ----------
function pattern() {
  const o = [];
  o.push(t(250, 112, 'Parents', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(640, 112, 'Children', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  const rows = [['Both unaffected', 'Some affected children occur', C.tealLight, C.tealDark], ['One affected, one unaffected', 'Some affected, some unaffected', C.cream, C.olive], ['Both affected', 'All children affected', '#f3d9c8', C.rust]];
  rows.forEach(([a, b, fill, edge], i) => {
    const y = 124 + i * 64;
    o.push(box(40, y, 400, 52, fill, edge, a, 40, { size: 16 }));
    o.push(arrow(444, y + 26, 474, y + 26, { w: 2.5 }));
    o.push(box(478, y, 382, 52, '#ffffff', edge, b, 38, { size: 16 }));
  });
  // pedigree
  o.push(t(450, 326, 'Reading it as a family tree (shaded = affected)', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(rect(320, 360, 44, 44, '#ffffff', C.ink, 3));
  o.push(`<circle cx="530" cy="382" r="22" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(line(364, 382, 508, 382, C.ink, 3));
  o.push(line(436, 382, 436, 430, C.ink, 3));
  o.push(rect(414, 430, 44, 44, C.rust, C.ink, 3));
  o.push(t(342, 356, 'Cc', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(t(530, 356, 'Cc', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(t(436, 492, 'cc', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(t(300, 390, 'unaffected', { size: 13, anchor: 'end', fill: C.muted }));
  o.push(t(566, 388, 'unaffected', { size: 13, fill: C.muted }));
  o.push(t(478, 458, 'affected child', { size: 13, fill: C.muted }));
  return fin(o, 512, [
    'Two unaffected parents with an affected child: the allele is recessive.',
    'Each parent is a carrier and passed one recessive allele to the child.',
    ['Two affected parents with an unaffected child would show a dominant allele.', { fill: C.tealDark }],
  ], 'Working out the inheritance pattern');
}

// ---------- 4. Down's syndrome chromosome count ----------
function chrom() {
  const o = [];
  const row = (y, aTxt, bTxt, cTxt, aFill, aEdge, cFill, cEdge, aN, bN, cN, lbl) => {
    o.push(t(40, y - 14, lbl, { size: 16, weight: 700, fill: aEdge }));
    o.push(box(40, y, 230, 80, aFill, aEdge, aTxt, 26, { size: 15 }, 19));
    o.push(t(300, y + 50, '+', { size: 30, weight: 700, anchor: 'middle' }));
    o.push(box(330, y, 230, 80, C.tealLight, C.tealDark, bTxt, 26, { size: 15 }, 19));
    o.push(arrow(566, y + 40, 612, y + 40, { w: 3 }));
    o.push(box(618, y, 242, 80, cFill, cEdge, cTxt, 28, { size: 15, weight: 700 }, 19));
    o.push(t(155, y + 100, aN, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(445, y + 100, bN, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(739, y + 100, cN, { size: 19, weight: 700, anchor: 'middle' }));
  };
  row(150, 'Gamete with one extra chromosome', 'Normal gamete', 'Body cells of the child (Down’s syndrome)', '#f3d9c8', C.rust, '#f3d9c8', C.rust, '23 + 1 = 24', '23', '24 + 23 = 47', 'With an extra chromosome');
  row(340, 'Normal gamete', 'Normal gamete', 'Normal body cell', C.tealLight, C.tealDark, C.tealLight, C.tealDark, '23', '23', '23 + 23 = 46', 'Normal');
  return fin(o, 470, [
    'Human body cells normally have 46 chromosomes, in 23 pairs. A gamete has 23.',
    'Down’s syndrome is caused by a whole extra chromosome: 47 in the body cells.',
    ['It is not a faulty allele on a normal chromosome, which is why it is described differently.', { fill: C.tealDark }],
  ], 'Counting chromosomes: Down’s syndrome');
}

export const figures = [
  { name: '01-genetic-diagrams', after: '## Inherited disorders caused by alleles', svg: punnett(),
    alt: 'Three Punnett squares: polydactyly Dd by dd, cystic fibrosis Cc by Cc and sickle cell anaemia Hh by hh, with affected, carrier and unaffected genotypes coloured and the probabilities 1/2, 1/4 and 1/2.',
    caption: 'Genetic diagrams for polydactyly, cystic fibrosis and sickle cell anaemia.' },
  { name: '02-three-children', after: '### Worked example 2: cystic fibrosis, two carriers', svg: prob(),
    alt: 'Three children each with a 3/4 chance of being unaffected, giving 27/64 = 0.42 for none affected and 37/64 = 0.58 for at least one affected.',
    caption: 'Two carriers with three children: independent probabilities are multiplied.' },
  { name: '03-inheritance-pattern', after: '### Worked example 3: working out the inheritance pattern', svg: pattern(),
    alt: 'Table of parent and child outcomes and a small family tree showing two unaffected parents with an affected child, which shows a recessive allele.',
    caption: 'Two unaffected parents with an affected child show a recessive allele.' },
  { name: '04-chromosome-count', after: '### Worked example 6: counting chromosomes', svg: chrom(),
    alt: 'Chromosome counts: a gamete of 23 plus 1 equals 24 joined to a normal gamete of 23 gives 47; two normal gametes give 46.',
    caption: 'Counting chromosomes: an extra chromosome gives 47 in the body cells.' },
];
