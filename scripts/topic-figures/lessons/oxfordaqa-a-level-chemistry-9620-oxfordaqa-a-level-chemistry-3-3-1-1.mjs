// Figure for OxfordAQA A-level Chemistry 9620, 3.3.1.1 Nomenclature: the six formulas for butan-2-ol.
import { C, t, tc, bond, lab, finish, pn } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-1-1';
function fig() {
  const o = [];
  pn(o, 50, 110, 440, 330, 'Displayed formula of butan-2-ol');
  const cy = 300, cs = [130, 210, 290, 370];
  const at = (x, y, s, r = 15) => lab(o, x, y, s, { size: 18, r });
  const b = (x1, y1, x2, y2) => o.push(bond(x1, y1, x2, y2, { gap1: 16, gap2: 16 }));
  for (let i = 0; i < 3; i++) b(cs[i], cy, cs[i + 1], cy);
  const hs = [[130, cy - 55], [130, cy + 55], [80, cy], [210, cy + 55], [290, cy - 55], [290, cy + 55], [370, cy - 55], [370, cy + 55], [420, cy]];
  const owner = [0, 0, 0, 1, 2, 2, 3, 3, 3];
  hs.forEach(([x, y], i) => { b(cs[owner[i]], cy, x, y); });
  b(210, cy, 210, cy - 55); b(210, cy - 55, 210, cy - 105);
  hs.forEach(([x, y]) => at(x, y, 'H'));
  cs.forEach((x) => at(x, cy, 'C', 17));
  at(210, cy - 55, 'O'); at(210, cy - 105, 'H');
  o.push(tc(270, 395, 'C₄H₁₀O: 10 H, 4 C, 1 O', { size: 15, fill: C.muted }));
  pn(o, 510, 110, 340, 330, 'Skeletal formula');
  const pts = [[560, 360], [630, 320], [700, 360], [770, 320]];
  o.push(`<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`);
  o.push(bond(630, 320, 630, 245, { gap2: 20 }));
  o.push(tc(630, 232, 'OH', { size: 24, weight: 700 }));
  o.push(tc(630, 400, 'OH on the second carbon', { size: 15, fill: C.muted }));
  pn(o, 50, 460, 800, 120, 'The other formulas');
  o.push(t(70, 520, 'Structural: CH₃CH(OH)CH₂CH₃', { size: 18, weight: 700 }));
  o.push(t(470, 520, 'Molecular: C₄H₁₀O', { size: 18, weight: 700 }));
  o.push(t(70, 556, 'General: CₙH₂ₙ₊₁OH', { size: 18, weight: 700 }));
  o.push(t(470, 556, 'Empirical: C₄H₁₀O (same as molecular)', { size: 18, weight: 700 }));
  return finish(o, 590, 'Six formulas for butan-2-ol', ['The displayed formula shows every atom and every bond. The skeletal formula uses lines for the carbon skeleton, omits C and H on C, and shows the functional group (OH, not just O).']);
}
export const figures = [{ name: '01-six-formulas-butan-2-ol', after: '## Six formulas for one compound', svg: fig(),
  alt: 'Butan-2-ol shown as a displayed formula with all four carbons, ten hydrogens and the OH group on the second carbon, and as a skeletal zig-zag of four carbons with OH on the second carbon. Other formulas: structural CH3CH(OH)CH2CH3, molecular C4H10O, general formula CnH2n+1OH, empirical C4H10O.',
  caption: 'Butan-2-ol: displayed and skeletal formulas, with the structural, molecular, general and empirical formulas.' }];
