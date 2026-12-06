// Figure for Cambridge A Level Chemistry 9701, Amino acids: species and overall charge at low pH, isoelectric point, high pH.
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-amino-acids';
function fig() {
  const o = [];
  const cols = [
    ['low pH (acid added)', ['⁺H₃NCH(R)COOH'], 'overall charge +1', '#f6dccc', C.rust],
    ['isoelectric point', ['⁺H₃NCH(R)COO⁻', '(zwitterion)'], 'overall charge 0', C.tealLight, C.tealDark],
    ['high pH (alkali added)', ['H₂NCH(R)COO⁻'], 'overall charge −1', '#d9e4f3', C.blue],
  ];
  cols.forEach((c, i) => {
    const x = 50 + i * 275;
    bx(o, x, 130, 250, 150, [c[0], ...c[1], c[2]], { size: 18, fill: c[3], edge: c[4] });
  });
  o.push(arrow(300 + 4, 205, 325 - 0, 205, { w: 3.5 })); o.push(arrow(575 + 4, 205, 600, 205, { w: 3.5 }));
  o.push(arrow(50, 330, 850, 330, { w: 3.5 }));
  o.push(t(50, 362, 'pH increases', { size: 16, fill: C.muted, weight: 700 }));
  o.push(t(850, 362, 'add OH⁻ (alkali)', { size: 16, fill: C.muted, weight: 700, anchor: 'end' }));
  return finish(o, 390, 'Amino acid species at different pH', ['pH below the isoelectric point: positive. pH at the isoelectric point: no overall charge (zwitterion). pH above it: negative. Each amino acid has its own isoelectric point.']);
}
export const figures = [{ name: '01-species-by-ph', after: '## Acid and base properties', svg: fig(),
  alt: 'Three boxes in order of increasing pH: at low pH the amino acid is +H3NCH(R)COOH with overall charge +1; at the isoelectric point it is the zwitterion +H3NCH(R)COO- with charge 0; at high pH it is H2NCH(R)COO- with overall charge minus 1.',
  caption: 'Species of an amino acid H₂NCH(R)COOH: +1 at low pH, the zwitterion (0) at the isoelectric point, −1 at high pH.' }];
