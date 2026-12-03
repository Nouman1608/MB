// Figure for OxfordAQA A-level Biology 9610 Mutation and cancer (3.2.11): predicting the outcome of mutations.
// Values are the study guide's worked example 1 (mRNA AUG UUC GGA CAU UGG AAA UAA).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { wbox } from './_oaqa-bio-helpers.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-mutation-and-cancer';
const W = 900;

function fig() {
  const o = [];
  o.push(rect(40, 90, 820, 80, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(60, 125, 'Original mRNA:  AUG UUC GGA CAU UGG AAA UAA', { size: 20, weight: 700 }));
  o.push(t(60, 155, 'Polypeptide:  Met-Phe-Gly-His-Trp-Lys', { size: 20 }));
  const rows = [
    ['Substitution', 'codon 3, GGA to GGU', 'Gly is still coded', 'No change to the polypeptide (degenerate code)', C.tealLight, C.tealDark],
    ['Substitution', 'codon 4, CAU to CGU', 'Arg instead of His', 'One amino acid changes; the rest are the same', C.cream, C.olive],
    ['Substitution', 'codon 5, UGG to UGA', 'Stop codon', 'Chain ends early: Met-Phe-Gly-His', '#f6e3d6', C.rust],
    ['Deletion', 'fourth base (first U of UUC)', 'AUG UCG GAC AUU GGA AAU AA...', 'Every amino acid after Met changes: Met-Ser-Asp-Ile-Gly-Asn', '#f6e3d6', C.rust],
  ];
  const y0 = 215;
  o.push(t(170, y0 - 12, 'Mutation', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(470, y0 - 12, 'New codons', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(750, y0 - 12, 'Result', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  rows.forEach(([m, where, codons, res, fill, edge], i) => {
    const y = y0 + i * 100, h = 88;
    wbox(o, 40, y, 260, h, m, where, 28, fill, edge, { size: 16 });
    wbox(o, 320, y, 300, h, null, codons, 34, '#ffffff', C.panelEdge, { size: 16 });
    wbox(o, 640, y, 220, h, null, res, 23, fill, edge, { size: 16 });
    o.push(arrow(300, y + h / 2, 318, y + h / 2, { w: 3 }));
    o.push(arrow(620, y + h / 2, 638, y + h / 2, { w: 3 }));
  });
  const n = note(40, y0 + 4 * 100 + 10, 820, [
    'A substitution affects at most one codon',
    ['A deletion shifts the reading frame, so every triplet after it changes.', { fill: C.tealDark }],
    'Method: split into triplets, make the change, re-split from the start, translate, compare.',
  ]);
  o.push(n.svg);
  return svg(W, y0 + 4 * 100 + 10 + n.height + 40, 'Predicting the outcome of a mutation', o.join('\n'));
}

export const figures = [
  { name: '01-predicting-mutations', after: '## Predicting the outcome: a supplied genetic code', svg: fig(),
    alt: 'The original mRNA AUG UUC GGA CAU UGG AAA UAA codes Met-Phe-Gly-His-Trp-Lys. Four mutations are traced. Substituting GGA with GGU still codes Gly, so there is no change. Substituting CAU with CGU gives Arg instead of His, so one amino acid changes. Substituting UGG with UGA gives a stop codon, so the chain ends early as Met-Phe-Gly-His. Deleting the fourth base shifts the reading frame so every amino acid after Met changes, giving Met-Ser-Asp-Ile-Gly-Asn. A panel says a substitution affects at most one codon while a deletion shifts the reading frame.',
    caption: 'Substitutions change at most one codon; a deletion shifts the reading frame and changes everything after it.' },
];

