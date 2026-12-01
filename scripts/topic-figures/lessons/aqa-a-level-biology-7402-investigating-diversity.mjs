// AQA A-level Biology 7402 3.4.7: four ways to compare genetic diversity, indirect to direct (from the notes' table).
import { C, svg, t, arrow } from '../style.mjs';
import { card, wrap, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-investigating-diversity';

function fig() {
  const rows = [
    ['Frequency of observable characteristics', 'Easy, cheap, no technology', 'Environment affects them; many genes; DNA differences inferred, not seen'],
    ['Amino acid sequence of proteins', 'Closer to the genes', 'Degenerate code hides some DNA differences'],
    ['Base sequence of mRNA', 'Shows the coding bases actually transcribed', 'Only expressed genes; introns removed'],
    ['Base sequence of DNA', 'Direct; detects all base differences', 'One gene is a small part of the genome'],
  ];
  let b = '';
  b += t(190, 124, 'Method', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
  b += t(470, 124, 'Strength', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(745, 124, 'Weakness', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  let y = 140;
  rows.forEach(([m, s, w], i) => {
    const mix = i / 3;
    const mc = card(80, y, 220, m, { head: null, size: 17, fill: i === 0 ? '#ffffff' : i === 3 ? C.tealLight : '#ffffff', edge: i === 3 ? C.tealDark : C.panelEdge, minH: 100, pad: 10 });
    const sc = card(310, y, 320, s, { size: 17, fill: C.tealLight, edge: C.teal, minH: 100, pad: 10 });
    const wc = card(640, y, 220, w, { size: 16, fill: '#f3d9c8', edge: C.rust, minH: 100, pad: 10 });
    b += mc.svg + sc.svg + wc.svg;
    y += Math.max(mc.h, sc.h, wc.h) + 12;
  });
  b += arrow(46, 150, 46, y - 22, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += `<text transform="translate(30 ${(150 + y) / 2}) rotate(-90)" font-size="17" font-weight="700" text-anchor="middle" fill="${C.tealDark}">indirect to direct</text>`;
  const f = footer(y + 8, ['Gene technology change: inferring DNA differences from characteristics was replaced by direct investigation of DNA sequences.']);
  b += f.svg;
  return svg(W, Math.round(y + 8 + f.h + 30), 'Four ways to compare genetic diversity', b);
}

export const figures = [
  { name: '01-four-comparison-methods', after: '## Four ways to compare, from indirect to direct', svg: fig(),
    alt: 'A table of four methods running from indirect to direct. Observable characteristics: easy, cheap and needing no technology, but affected by the environment and many genes, so DNA differences are inferred. Amino acid sequence: closer to the genes, but the degenerate code hides some DNA differences. mRNA base sequence: shows the coding bases actually transcribed, but only for expressed genes with introns removed. DNA base sequence: direct and detects all base differences, but one gene is a small part of the genome.',
    caption: 'From characteristics to DNA sequences: each step is more direct, each has a limitation.' },
];
