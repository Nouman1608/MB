// AQA A-level Biology 7402 3.2.1: telling eukaryotic cells, prokaryotic cells and viruses apart (from the notes).
import { C, svg, t, arrow } from '../style.mjs';
import { card, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-structure-of-prokaryotic-cells-and-viruses';

function fig() {
  let b = '';
  const clues = ['Nucleus visible', 'No nucleus, but ribosomes and a membrane', 'No membrane, cytoplasm or ribosomes'];
  const res = ['Eukaryotic cell', 'Prokaryotic cell', 'Virus'];
  const facts = [
    ['DNA linear, in the nucleus, bound to histones as chromosomes', 'Ribosomes larger (80S) in the cytoplasm', 'Membrane-bound organelles'],
    ['DNA circular, free in the cytoplasm, not bound to proteins', 'Ribosomes smaller (70S)', 'Cell wall contains murein', 'May have plasmids, a capsule, flagella'],
    ['Acellular and non-living', 'Genetic material (DNA or RNA)', 'Capsid made of protein', 'Attachment proteins bind to host receptors'],
  ];
  const fills = ['#dfe9f6', C.tealLight, '#f3d9c8'];
  const edges = [C.blue, C.tealDark, C.rust];
  const heights = [];
  const cardsF = facts.map((fs, i) => fs.map((x) => x));
  let maxH = 0;
  const tmp = facts.map((fs, i) => fs.reduce((a, l) => a + card(0, 0, 254, l, { size: 16, pad: 8 }).h + 6, 0));
  maxH = Math.max(...tmp);
  clues.forEach((c, i) => {
    const x = 40 + i * 282;
    b += card(x, 110, 258, c, { size: 18, minH: 100, fill: '#ffffff', edge: C.ink, sw: 2 }).svg;
    b += arrow(x + 129, 214, x + 129, 240, { w: 3.5 });
    b += card(x, 244, 258, '', { head: res[i], size: 21, minH: 50, fill: fills[i], edge: edges[i], sw: 3.5 }).svg;
    b += `<rect x="${x}" y="304" width="258" height="${maxH + 20}" rx="12" fill="#ffffff" stroke="${edges[i]}" stroke-width="2.5"/>`;
    let yy = 314;
    facts[i].forEach((l) => { const cc = card(x + 6, yy, 246, l, { size: 16, pad: 8, sw: 0, fill: 'none', edge: 'none' }); b += cc.svg; yy += cc.h + 6; });
  });
  const y = 304 + maxH + 20 + 22;
  const f = footer(y, [
    'Size supports but does not prove identity: back it with a named structure.',
    'Circular DNA in a eukaryotic cell may be mitochondrial or chloroplast DNA, not evidence of a prokaryote.',
  ]);
  b += f.svg;
  return svg(W, Math.round(y + f.h + 30), 'Eukaryotic cell, prokaryotic cell or virus?', b);
}

export const figures = [
  { name: '01-identify-cell-or-virus', after: '## Viruses: acellular and non-living', svg: fig(),
    alt: 'Three columns, each starting from what you see. A visible nucleus means a eukaryotic cell: linear DNA in the nucleus bound to histones, larger 80S ribosomes and membrane-bound organelles. No nucleus but ribosomes and a membrane means a prokaryotic cell: circular DNA free in the cytoplasm and not bound to proteins, smaller 70S ribosomes, a murein cell wall, and often plasmids, a capsule and flagella. No membrane, cytoplasm or ribosomes means a virus: acellular and non-living, with genetic material of DNA or RNA, a protein capsid and attachment proteins. Notes warn that size does not prove identity and that circular DNA in a eukaryotic cell may be mitochondrial or chloroplast DNA.',
    caption: 'Identify a cell or virus from a named structure, not from size alone.' },
];
