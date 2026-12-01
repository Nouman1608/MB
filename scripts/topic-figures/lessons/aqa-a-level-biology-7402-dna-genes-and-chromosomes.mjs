// AQA A-level Biology 7402 3.4.1: exons, introns and non-coding repeats along a eukaryotic DNA molecule (from the notes).
import { C, svg, t, panel } from '../style.mjs';
import { footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-dna-genes-and-chromosomes';

function fig() {
  let b = '';
  const y = 220, h = 70;
  const seg = (x, w, fill, label, sz = 17) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>` + t(x + w / 2, y + 41, label, { size: sz, anchor: 'middle', weight: 700 });
  b += t(450, 110, 'One DNA molecule in a eukaryotic nucleus (not to scale)', { size: 19, anchor: 'middle', fill: C.muted });
  b += seg(55, 130, C.rock, 'Repeats');
  b += seg(185, 120, C.teal, 'Exon');
  b += seg(305, 90, C.cream, 'Intron');
  b += seg(395, 120, C.teal, 'Exon');
  b += seg(515, 90, C.cream, 'Intron');
  b += seg(605, 120, C.teal, 'Exon');
  b += seg(725, 120, C.rock, 'Repeats');
  // gene bracket
  b += `<path d="M185 205 L185 190 L725 190 L725 205" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  b += t(455, 176, 'A gene at a fixed position: its locus', { size: 19, weight: 700, anchor: 'middle' });
  b += `<path d="M55 305 L55 320 L185 320 L185 305" fill="none" stroke="${C.olive}" stroke-width="3"/>`;
  b += t(120, 346, 'Non-coding multiple', { size: 16, anchor: 'middle', fill: C.olive }) + t(120, 366, 'repeats between genes', { size: 16, anchor: 'middle', fill: C.olive });
  b += `<path d="M725 305 L725 320 L845 320 L845 305" fill="none" stroke="${C.olive}" stroke-width="3"/>`;
  b += t(785, 346, 'Non-coding multiple', { size: 16, anchor: 'middle', fill: C.olive }) + t(785, 366, 'repeats between genes', { size: 16, anchor: 'middle', fill: C.olive });
  const f = footer(400, [
    ['Exons: base sequences within a gene that code for amino acid sequences.', { fill: C.tealDark, weight: 700 }],
    'Introns: non-coding sequences within a gene, separating exons.',
    'Non-coding multiple repeats: short sequences repeated many times between genes.',
    'Prokaryotic genes have no introns. Introns are removed from pre-mRNA, not from DNA.',
  ]);
  b += f.svg;
  return svg(W, Math.round(400 + f.h + 30), 'Non-coding DNA in eukaryotes', b);
}

export const figures = [
  { name: '01-exons-introns-repeats', after: '## Exons, introns and non-coding repeats', svg: fig(),
    alt: 'A bar representing eukaryotic DNA. A gene at a fixed position, its locus, contains three exons separated by two introns. Non-coding multiple repeats lie between genes on either side. Exons code for amino acid sequences, introns are non-coding sequences within a gene, prokaryotic genes have no introns, and introns are removed from pre-mRNA, not from DNA.',
    caption: 'Within a gene, exons code and introns do not; non-coding repeats lie between genes.' },
];
