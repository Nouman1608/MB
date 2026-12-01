// AQA A-level Biology 7402 3.4.2: DNA to polypeptide, with the base-pairing chain (from the notes).
import { C, svg, t, arrow, panel } from '../style.mjs';
import { card, footer, wrap, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-dna-and-protein-synthesis';

function fig() {
  let b = '';
  const boxes = [
    ['DNA (template strand)', C.tealLight, C.tealDark],
    ['Pre-mRNA (eukaryotes)', '#ffffff', C.panelEdge],
    ['mRNA', '#ffffff', C.panelEdge],
    ['Polypeptide', '#f3d9c8', C.rust],
  ];
  const notes = [
    'Transcription: RNA polymerase joins RNA nucleotides that pair with the template strand.',
    'Splicing: introns removed, exons joined.',
    'mRNA leaves the nucleus through a nuclear pore. Translation: tRNA anticodons pair with codons at the ribosome and peptide bonds form.',
  ];
  let y = 100;
  boxes.forEach(([lab, fill, edge], i) => {
    b += `<rect x="60" y="${y}" width="300" height="52" rx="12" fill="${fill}" stroke="${edge}" stroke-width="3"/>` + t(210, y + 33, lab, { size: 20, weight: 700, anchor: 'middle' });
    if (i < 3) {
      b += arrow(210, y + 54, 210, y + 88, { w: 3.5 });
      wrap(notes[i], 440, 17).forEach((l, k) => { b += t(400, y + 68 + k * 22 - (wrap(notes[i], 440, 17).length - 1) * 11, l, { size: 17, fill: C.tealDark }); });
      y += 88 + 2 + 2;
    }
  });
  y += 52 + 20;
  b += panel(40, y, 820, 60, '#ffffff', C.panelEdge);
  b += t(60, y + 36, 'Prokaryotes: transcription gives mRNA directly (no introns, so no splicing).', { size: 17, weight: 700 });
  y += 80;
  // base pairing table
  b += t(450, y + 20, 'Base-pairing chain', { size: 20, weight: 700, anchor: 'middle' });
  y += 36;
  const rows = [['DNA template', 'A', 'T', 'C', 'G'], ['mRNA codon', 'U', 'A', 'G', 'C'], ['tRNA anticodon', 'A', 'U', 'C', 'G']];
  rows.forEach((r, i) => {
    const ry = y + i * 44;
    b += `<rect x="140" y="${ry}" width="220" height="40" fill="${i === 0 ? C.teal : '#ffffff'}" stroke="${C.panelEdge}" stroke-width="2"/>` + t(250, ry + 27, r[0], { size: 18, weight: 700, anchor: 'middle' });
    for (let k = 1; k < 5; k++) {
      b += `<rect x="${360 + (k - 1) * 100}" y="${ry}" width="100" height="40" fill="${i === 0 ? C.teal : '#ffffff'}" stroke="${C.panelEdge}" stroke-width="2"/>` + t(410 + (k - 1) * 100, ry + 28, r[k], { size: 20, weight: 700, anchor: 'middle' });
    }
  });
  y += 3 * 44 + 22;
  const f = footer(y, ['mRNA = DNA coding strand, with U for T. Anticodon = DNA template strand, with U for T.']);
  b += f.svg;
  return svg(W, Math.round(y + f.h + 30), 'From DNA to polypeptide', b);
}

export const figures = [
  { name: '01-dna-to-polypeptide', after: '## Translation in detail', svg: fig(),
    alt: 'Flow from DNA template strand through transcription by RNA polymerase to pre-mRNA in eukaryotes, then splicing (introns removed, exons joined) to mRNA, which leaves the nucleus through a nuclear pore, then translation at the ribosome where tRNA anticodons pair with codons and peptide bonds form to give a polypeptide. In prokaryotes transcription gives mRNA directly. A table shows the base pairing: DNA template A, T, C, G gives mRNA codon U, A, G, C and tRNA anticodon A, U, C, G.',
    caption: 'From DNA to polypeptide, with the base-pairing chain: template, codon and anticodon.' },
];
