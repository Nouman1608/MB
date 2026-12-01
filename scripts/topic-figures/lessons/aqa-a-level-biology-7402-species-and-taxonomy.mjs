// AQA A-level Biology 7402 3.4.6: the taxonomic hierarchy as nested groups (from the notes' table).
import { C, svg, t } from '../style.mjs';
import { footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-species-and-taxonomy';

function fig() {
  const names = ['Domain', 'Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'];
  const fills = ['#f4f6f6', '#eaf1f0', '#dce9e7', '#cfe2df', '#c0dad6', '#b5d3cf', '#a6c8c3', '#f2e7b8'];
  let b = '';
  const top = 100;
  const pad = 12, hd = 34;
  // outermost box
  const n = names.length;
  const inner = 50;
  const total = inner + (n - 1) * (hd + pad);
  names.forEach((nm, i) => {
    const level = i; // 0 outermost
    const x = 60 + level * 46;
    const y = top + level * hd + level * pad / 2 * 0;
    const w = 780 - level * 92;
    const h = total - level * (hd + pad) + 0;
    b += `<rect x="${x}" y="${top + level * hd}" width="${w}" height="${h}" rx="10" fill="${fills[i]}" stroke="${C.ink}" stroke-width="2.5"/>`;
    b += t(x + 14, top + level * hd + 24, `${i + 1}. ${nm}`, { size: 18, weight: 700, fill: i === 7 ? C.olive : C.ink });
  });
  const f = footer(top + total + 24, [
    'Smaller groups sit inside larger groups, with no overlap. Each group is a taxon.',
    'The lowest shared taxon shows the closest relationship.',
    ['Binomial: genus + species, for example Homo sapiens. Genus capitalised, species lower case, italics.', { fill: C.tealDark, weight: 700 }],
  ]);
  b += f.svg;
  return svg(W, Math.round(top + total + 24 + f.h + 30), 'The taxonomic hierarchy', b);
}

export const figures = [
  { name: '01-taxonomic-hierarchy', after: '## Phylogenetic classification and the hierarchy', svg: fig(),
    alt: 'Eight nested boxes, largest first: 1 domain, 2 kingdom, 3 phylum, 4 class, 5 order, 6 family, 7 genus and 8 species, each group inside the one before with no overlap. Notes say each group is a taxon, the lowest shared taxon shows the closest relationship, and a binomial is genus plus species, for example Homo sapiens, with the genus capitalised and the species in lower case.',
    caption: 'Phylogenetic classification is a hierarchy: smaller groups inside larger groups, with no overlap.' },
];
