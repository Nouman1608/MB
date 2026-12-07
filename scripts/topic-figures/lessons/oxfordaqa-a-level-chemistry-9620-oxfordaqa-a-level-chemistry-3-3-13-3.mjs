// Figure for OxfordAQA A-level Chemistry 9620 3.3.13.3: cisplatin ligand replacement with DNA.
import { C, t, tc, finish, pnl, node, rarrow, circ } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-13-3';
// One square planar complex centred at (cx,cy): ligands at four corners, dative arrows donor -> Pt.
function complex(o, cx, cy, tl, tr, bl, br, colTop, colBot) {
  const d = 70, g = 26;
  [[-d, -d, tl, colTop], [d, -d, tr, colTop], [-d, d, bl, colBot], [d, d, br, colBot]].forEach(([dx, dy, lab, col]) => {
    const sx = cx + dx, sy = cy + dy, k = (Math.hypot(dx, dy) - 34) / Math.hypot(dx, dy), k0 = 30 / Math.hypot(dx, dy);
    const tx = lab === 'N–G' && dx < 0 ? sx - 17 : sx - dx * k0, ty = lab === 'N–G' && dx < 0 ? sy - 17 : sy - dy * k0;
    o.push(`<line x1="${tx}" y1="${ty}" x2="${cx + dx * (1 - k) + 0}" y2="${cy + dy * (1 - k)}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
    o.push(tc(sx, sy + 6, lab, { size: 18, weight: 700, fill: col }));
  });
  o.push(circ(cx, cy, 20, '#ffffff', C.ink, 3)); o.push(tc(cx, cy + 6, 'Pt', { size: 18, weight: 700 }));
}
function fig() {
  const o = [];
  pnl(o, 110, 280, 'Cisplatin: cis-[Pt(NH₃)₂Cl₂]', 30, 370); pnl(o, 110, 280, 'Bound to DNA', 500, 370);
  complex(o, 215, 270, 'NH₃', 'NH₃', 'Cl', 'Cl', C.ink, C.rust);
  complex(o, 685, 270, 'NH₃', 'NH₃', 'N–G', 'N–G', C.ink, C.tealDark);
  o.push(tc(215, 375, 'square planar, all angles 90°', { size: 14.5 }));
  o.push(tc(685, 375, 'two N→Pt co-ordinate bonds', { size: 14.5 }));
  rarrow(o, 408, 492, 262, ['+ 2 G–N:']);
  o.push(tc(450, 292, '+ 2Cl^−^', { size: 15, weight: 700, fill: C.rust })); o.push(tc(450, 312, 'released', { size: 13.5, fill: C.rust }));
  node(o, 30, 420, 175, 80, ['1. Cl^−^ replaced', 'by guanine N'], { size: 14.5, fill: C.cream, edge: C.olive });
  node(o, 250, 420, 175, 80, ['2. Both cis Cl^−^', 'go: 2 N bind'], { size: 14.5, fill: C.cream, edge: C.olive });
  node(o, 470, 420, 175, 80, ['3. DNA is', 'distorted'], { size: 14.5, fill: C.cream, edge: C.olive });
  node(o, 690, 420, 180, 80, ['4. DNA not copied:', 'no cell division'], { size: 14.5, fill: '#d6e8e4', edge: C.tealDark });
  [[208, 247], [428, 467], [648, 687]].forEach(([a, b]) => o.push(`<line x1="${a}" y1="460" x2="${b}" y2="460" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`));
  return finish(o, 540, 'How cisplatin stops DNA replication', ['The two NH₃ ligands stay on platinum; the two Cl^−^ ligands leave. Platinum stays Pt(II) with 4 co-ordinate bonds. G–N: is a guanine nitrogen.']);
}
export const figures = [{ name: '01-cisplatin-dna', after: '## How cisplatin stops DNA replication', svg: fig(),
  alt: 'Square planar cisplatin with two NH3 ligands next to each other and two chloride ligands next to each other around platinum, reacting with two guanine nitrogen atoms to give platinum bound to two nitrogen atoms by co-ordinate bonds and releasing two chloride ions. Below, four steps: chloride replaced by nitrogen on guanine, both cis chlorides replaced so two nearby nitrogens bind, DNA is distorted, DNA cannot be copied so the cell cannot divide.',
  caption: 'Both cis Cl⁻ ligands are replaced by DNA nitrogen atoms, which distorts the DNA so the cancer cell cannot divide.' }];
