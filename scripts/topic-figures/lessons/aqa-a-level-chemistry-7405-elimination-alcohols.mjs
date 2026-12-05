// Figure for AQA A-level Chemistry 7405, Elimination of alcohols: three-step mechanism for propan-2-ol.
import { C, t, tc, rect, circ, arrow, finish } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-elimination-alcohols';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, 146, 'Propan-2-ol, heated with concentrated H₂SO₄ or H₃PO₄ (catalyst)', { size: 18, weight: 700, fill: C.tealDark }));
  const rows = [
    ['CH₃CH(OH)CH₃ + H^+^', 'CH₃CH(OH₂^+^)CH₃', 'Arrow from the lone pair on O of –OH to H^+^'],
    ['CH₃CH(OH₂^+^)CH₃', 'CH₃C^+^HCH₃ + H₂O', 'Arrow from the C–O bond to O'],
    ['CH₃C^+^HCH₃', 'CH₂=CHCH₃ + H^+^', 'Arrow from a C–H bond on a β-carbon to the C–C bond to C^+^'],
  ];
  rows.forEach(([a, b, d], i) => {
    const y = 175 + i * 128;
    o.push(rect(80, y, 740, 108, i % 2 ? '#f4f6f6' : '#dce9e7', C.tealDark, 2.5, 12));
    o.push(circ(112, y + 30, 18, C.mustard, C.ink, 2.5)); o.push(tc(112, y + 37, String(i + 1), { size: 20, weight: 700 }));
    o.push(tc(260, y + 42, a, { size: 20, weight: 700 })); o.push(arrow(405, y + 36, 450, y + 36, { w: 4 })); o.push(tc(620, y + 42, b, { size: 20, weight: 700 }));
    o.push(tc(450, y + 86, d, { size: 17, fill: C.rust, weight: 700 }));
  });
  o.push(t(100, 568, 'Step 2 forms a carbocation; step 3 regenerates H^+^. Propene is the only product.', { size: 16, fill: C.muted }));
  return finish(o, 580, 'Elimination of water from an alcohol', ['The reaction is acid-catalysed elimination (dehydration). Both methyl groups of propan-2-ol are equivalent, so propene is the only alkene formed.']);
}
export const figures = [{ name: '01-elimination-mechanism', after: '## The mechanism: what each arrow must show', svg: fig(),
  alt: 'Three-step mechanism for elimination of water from propan-2-ol. Step 1: the lone pair on oxygen takes H+ to form CH3CH(OH2+)CH3. Step 2: the C-O bond breaks onto oxygen, giving the carbocation CH3CH+CH3 and H2O. Step 3: a C-H bond on a beta carbon forms the C=C, giving propene and regenerating H+.',
  caption: 'Elimination from propan-2-ol in three arrows: protonation, loss of water to a carbocation, then loss of H⁺ to form propene.' }];
