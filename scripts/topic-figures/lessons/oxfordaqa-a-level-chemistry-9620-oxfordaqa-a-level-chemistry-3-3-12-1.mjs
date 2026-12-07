// Figure for OxfordAQA A-level Chemistry 9620 3.3.12.1: nylon 6,6 from hexanedioic acid and hexane-1,6-diamine.
import { C, t, tc, arrow, finish, pnl, node, brackets, line } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-12-1';
function fig() {
  const o = []; pnl(o, 110, 425, 'Nylon 6,6: condensation polymerisation', 50, 800);
  node(o, 110, 172, 290, 80, ['hexanedioic acid', 'HOOC–(CH₂)₄–COOH'], { size: 16, fill: '#d6e8e4' });
  o.push(tc(430, 222, '+', { size: 26, weight: 700 }));
  node(o, 460, 172, 290, 80, ['hexane-1,6-diamine', 'H₂N–(CH₂)₆–NH₂'], { size: 16, fill: '#f6e3d6', edge: C.rust });
  o.push(arrow(430, 268, 430, 328, { w: 4 }));
  o.push(t(450, 292, 'water lost at each link:', { size: 14.5, fill: C.muted })); o.push(t(450, 312, '2H₂O per repeating unit (2n for n units)', { size: 14.5, fill: C.muted }));
  const segs = [['CO', 50, 0], ['(CH₂)₄', 90, 0], ['CO', 50, 1], ['NH', 50, 1], ['(CH₂)₆', 90, 0], ['NH', 50, 0]];
  const y = 362, h = 52; let x = 150;
  o.push(line(95, y + h / 2, 150, y + h / 2, C.ink, 3)); o.push(line(x + 480 - 10, y + h / 2, 655, y + h / 2, C.ink, 3));
  const pos = [];
  segs.forEach(([s, w, hl]) => { node(o, x, y, w, h, [s], { size: 17, head: false, fill: pos.length >= 3 ? '#f6e3d6' : '#d6e8e4', edge: pos.length >= 3 ? C.rust : C.tealDark }); pos.push([x, w]); x += w + 6; });
  brackets(o, 130, y - 14, 490, h + 28);
  o.push(tc(640, y + h + 28, 'n', { size: 22, weight: 700 }));
  const ax1 = pos[2][0], ax2 = pos[3][0] + pos[3][1];
  o.push(line(ax1, y + h + 12, ax2, y + h + 12, C.rust, 3));
  o.push(tc((ax1 + ax2) / 2, y + h + 34, 'amide (peptide) link –CO–NH–', { size: 15, weight: 700, fill: C.rust }));
  o.push(tc(450, 498, 'teal = from the acid, rust = from the amine', { size: 13.5, fill: C.muted }));
  return finish(o, 525, 'Condensation polymers: a polyamide', ['Repeating unit –[CO–(CH₂)₄–CO–NH–(CH₂)₆–NH]–. The δ+ H of N–H on one chain forms hydrogen bonds with the lone pair on the δ− O of C=O on a neighbouring chain, so polyamides are strong with high melting points.']);
}
export const figures = [{ name: '01-nylon-66', after: '## The linkages, drawn out', svg: fig(),
  alt: 'Nylon 6,6 is made by condensation polymerisation of hexanedioic acid, HOOC-(CH2)4-COOH, with hexane-1,6-diamine, H2N-(CH2)6-NH2, losing 2H2O per repeating unit. The repeating unit is drawn in brackets with extension bonds and subscript n: CO, (CH2)4, CO, NH, (CH2)6, NH. The CO-NH amide, or peptide, link is highlighted.',
  caption: 'Nylon 6,6: hexanedioic acid and hexane-1,6-diamine join through amide links, losing water at each link.' }];
