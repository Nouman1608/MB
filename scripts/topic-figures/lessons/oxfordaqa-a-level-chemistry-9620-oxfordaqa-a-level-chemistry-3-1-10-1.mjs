// Figure for OxfordAQA A-level Chemistry 9620 3.1.10.1 Bronsted-Lowry acid-base equilibria: conjugate pairs for CH3COOH + H2O (notes' worked reminder).
import { C, t, tc, rect, finish, arrow } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-10-1';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 520, '#ffffff', C.panelEdge, 2.5, 14));
  const box = (x, y, s, role, fill, edge) => {
    o.push(rect(x, y, 230, 100, fill, edge, 3, 14));
    o.push(tc(x + 115, y + 48, s, { size: 28, weight: 700 }));
    o.push(tc(x + 115, y + 80, role, { size: 15, fill: C.muted }));
  };
  o.push(tc(165, 168, 'Reactants', { size: 18, weight: 700, fill: C.tealDark })); o.push(tc(735, 168, 'Products', { size: 18, weight: 700, fill: C.tealDark }));
  box(80, 190, 'CH₃COOH', 'acid in the forward reaction', '#f6e3d3', C.rust);
  box(590, 190, 'CH₃COO⁻', 'base in the reverse reaction', '#dce9e7', C.tealDark);
  box(80, 360, 'H₂O', 'base in the forward reaction', '#dce9e7', C.tealDark);
  box(590, 360, 'H₃O⁺', 'acid in the reverse reaction', '#f6e3d3', C.rust);
  o.push(arrow(320, 240, 580, 240, { w: 4, color: C.rust, marker: 'ahR' }));
  o.push(tc(450, 224, 'loses H⁺', { size: 18, weight: 700, fill: C.rust }));
  o.push(tc(450, 272, 'conjugate pair', { size: 15, fill: C.muted }));
  o.push(arrow(320, 410, 580, 410, { w: 4, color: C.tealDark, marker: 'ahT' }));
  o.push(tc(450, 394, 'gains H⁺', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 442, 'conjugate pair', { size: 15, fill: C.muted }));
  o.push(tc(450, 520, 'CH₃COOH + H₂O  ⇌  CH₃COO⁻ + H₃O⁺', { size: 24, weight: 700 }));
  o.push(tc(450, 560, 'Each pair differs by one H⁺; the acid is the proton donor and the base is the proton acceptor.', { size: 15 }));
  o.push(tc(450, 590, 'Charges: CH₃COOH 0 → CH₃COO⁻ −1 (falls by 1); H₂O 0 → H₃O⁺ +1 (rises by 1).', { size: 15 }));
  return finish(o, 650, 'Conjugate acid–base pairs', ['In the forward reaction CH₃COOH is the acid and H₂O the base; in the reverse reaction H₃O⁺ is the acid and CH₃COO⁻ the base.']);
}
export const figures = [{ name: '01-conjugate-pairs', after: '## Conjugate pairs', svg: fig(),
  alt: 'Conjugate acid-base pairs for CH3COOH plus H2O in equilibrium with CH3COO minus plus H3O plus. CH3COOH loses H plus to become CH3COO minus, and H2O gains H plus to become H3O plus. CH3COOH and H3O plus are the acids, H2O and CH3COO minus are the bases.',
  caption: 'CH₃COOH / CH₃COO⁻ and H₃O⁺ / H₂O are conjugate pairs: each pair differs by one H⁺.' }];
