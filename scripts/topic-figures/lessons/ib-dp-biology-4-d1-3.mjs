// IB DP Biology D1.3 Mutation and gene editing (HL): CRISPR-Cas9 steps. Facts from "HL only: CRISPR-Cas9 gene editing (D1.3.9)".
import { C, svg, panel, t } from '../style.mjs';
import { numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-biology-4-d1-3';
const W = 900;

function crispr() {
  const o = [];
  // schematic of Cas9 on DNA
  o.push(panel(30, 110, 840, 250));
  const x0 = 80, x1 = 820, yT = 262, yB = 292, cut = 450;
  o.push(`<line x1="${x0}" y1="${yT}" x2="${cut - 6}" y2="${yT}" stroke="${C.ink}" stroke-width="7"/><line x1="${cut + 6}" y1="${yT}" x2="${x1}" y2="${yT}" stroke="${C.ink}" stroke-width="7"/>`);
  o.push(`<line x1="${x0}" y1="${yB}" x2="${cut - 6}" y2="${yB}" stroke="${C.tealDark}" stroke-width="7"/><line x1="${cut + 6}" y1="${yB}" x2="${x1}" y2="${yB}" stroke="${C.tealDark}" stroke-width="7"/>`);
  o.push(`<line x1="${cut}" y1="${yT - 22}" x2="${cut}" y2="${yB + 22}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="6 5"/>`);
  o.push(t(cut, yB + 52, 'Cas9 cuts both strands', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(60, yT - 14, 'DNA', { size: 16, weight: 700, fill: C.muted }));
  // guide RNA pairing below... above top strand
  const gx0 = 330, gx1 = 570, gy = 224;
  for (let x = gx0 + 10; x <= gx1 - 10; x += 20) o.push(`<line x1="${x}" y1="${gy}" x2="${x}" y2="${yT - 4}" stroke="${C.muted}" stroke-width="2"/>`);
  o.push(`<line x1="${gx0}" y1="${gy}" x2="${gx1}" y2="${gy}" stroke="${C.rust}" stroke-width="8" stroke-linecap="round"/>`);
  o.push(t(gx0 - 14, gy + 6, 'guide RNA', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(gx1 + 14, gy + 6, '~20 bases, complementary to the target', { size: 15, fill: C.muted }));
  // Cas9
  o.push(`<rect x="${cut - 70}" y="146" width="140" height="56" rx="28" fill="${C.teal}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(cut, 183, 'Cas9', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="${cut}" y1="202" x2="${cut}" y2="${gy - 4}" stroke="${C.ink}" stroke-width="3"/>`);
  // steps
  const steps = [
    ['Design a guide RNA:', 'about 20 bases complementary to the target site in the gene'],
    ['The guide RNA binds Cas9', 'and leads it to the matching DNA sequence by base pairing'],
    ['Cas9 cuts', 'both strands of the DNA at that site'],
    ['The cell repairs the cut', 'with one of two outcomes:'],
  ];
  steps.forEach(([h, rest], i) => {
    const y = 380 + i * 54;
    o.push(`<rect x="30" y="${y}" width="840" height="46" rx="10" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
    o.push(numBadge(60, y + 23, i + 1));
    o.push(`<text x="88" y="${y + 30}" font-size="18" fill="${C.ink}"><tspan font-weight="700">${h}</tspan> ${rest}</text>`);
  });
  const outs = [
    [30, ['Simple rejoining of the ends often inserts', 'or deletes a few bases:'], 'a frameshift knocks the gene out', C.rust],
    [465, ['A DNA template with the desired', 'sequence is supplied:'], 'the cell copies it into the gap: a precise change', C.tealDark],
  ];
  outs.forEach(([x, ls, res, col]) => {
    const w = 405;
    o.push(`<rect x="${x}" y="612" width="${w}" height="112" rx="12" fill="#ffffff" stroke="${col}" stroke-width="2.5"/>`);
    ls.forEach((l, j) => o.push(t(x + w / 2, 646 + j * 24, l, { size: 17, anchor: 'middle' })));
    o.push(t(x + w / 2, 646 + 2 * 24 + 6, res, { size: 16.5, weight: 700, fill: col, anchor: 'middle' }));
  });
  return svg(W, 750, 'How CRISPR-Cas9 edits a gene', o.join('\n'), 'The guide RNA finds the target; Cas9 cuts; the cell repairs');
}

export const figures = [
  { name: '01-crispr-cas9-steps', after: '## HL only: CRISPR-Cas9 gene editing (D1.3.9)', svg: crispr(),
    alt: 'A schematic shows Cas9 on a DNA double helix drawn as two parallel lines, with a guide RNA of about 20 bases paired to the target site and a dashed line where Cas9 cuts both strands. Four numbered steps follow: design a guide RNA complementary to the target; the guide RNA binds Cas9 and leads it to the matching sequence by base pairing; Cas9 cuts both strands; the cell repairs the cut. Two outcomes: simple rejoining of the ends often inserts or deletes a few bases causing a frameshift that knocks the gene out, or, if a DNA template with the desired sequence is supplied, the cell copies it into the gap for a precise change.',
    caption: 'A guide RNA leads Cas9 to its target, Cas9 cuts both strands, and the cell repair either knocks the gene out or makes a precise change.' },
];
