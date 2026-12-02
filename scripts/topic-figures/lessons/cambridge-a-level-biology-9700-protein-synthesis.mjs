// Cambridge 9700 6.2: from template strand to polypeptide (worked example from the revision notes).
import { C, svg, t, arrow, card, W, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-protein-synthesis';
function f() {
  let b = '';
  const cx = [330, 530, 730], bw = 160;
  const rows = [
    { y: 130, label: 'Template strand', trip: ['TAC', 'GGT', 'CTT'], pre: '3′-', post: '-5′', fill: '#dce9e7', edge: C.tealDark },
    { y: 280, label: 'mRNA codons', trip: ['AUG', 'CCA', 'GAA'], pre: '5′-', post: '-3′', fill: '#f2e7b8', edge: C.olive },
    { y: 430, label: 'tRNA anticodons', trip: ['UAC', 'GGU', 'CUU'], pre: '', post: '', fill: '#f6e3d4', edge: C.rust },
    { y: 580, label: 'Amino acids', trip: ['Met', 'Pro', 'Glu'], pre: '', post: '', fill: '#fff', edge: C.blue },
  ];
  rows.forEach((r) => {
    b += t(40, r.y + 44, r.label, { size: 20, weight: 700 });
    r.trip.forEach((s, i) => { b += card(cx[i] - bw / 2, r.y, bw, null, { head: s, size: 26, fill: r.fill, edge: r.edge, minH: 66 }).svg; });
    if (r.pre) { b += t(cx[0] - bw / 2 - 8, r.y + 44, r.pre, { size: 20, weight: 700, anchor: 'end', fill: C.muted }) + t(cx[2] + bw / 2 + 8, r.y + 44, r.post, { size: 20, weight: 700, fill: C.muted }); }
  });
  const steps = [
    [196, 'Transcription: RNA nucleotides pair'],
    [346, 'Anticodons pair with the codons'],
    [496, 'Translation: peptide bonds join the amino acids'],
  ];
  steps.forEach(([y, s]) => {
    b += arrow(430, y, 430, y + 80, { color: C.ink, w: 3.5 });
    b += t(452, y + 46, s, { size: 17, fill: C.muted });
  });
  return svg(W, 680, 'From template strand to polypeptide', b);
}
export const figures = [
  fig('01-template-to-polypeptide', '## 6.2.3 Translation', f(),
    'A worked example in four rows, linked by downward arrows. The template strand 3-prime TAC GGT CTT 5-prime is transcribed, with complementary RNA nucleotides pairing and U pairing with A, to give the mRNA codons 5-prime AUG CCA GAA 3-prime. The tRNA anticodons UAC, GGU and CUU pair with these codons. In translation, peptide bonds join the amino acids methionine, proline and glutamic acid, written Met, Pro, Glu.',
    'Worked example: template strand, mRNA codons, tRNA anticodons and the amino acids Met-Pro-Glu.'),
];
