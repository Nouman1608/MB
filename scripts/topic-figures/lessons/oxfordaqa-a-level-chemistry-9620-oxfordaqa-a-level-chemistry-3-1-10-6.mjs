// Figure for OxfordAQA A-level Chemistry 9620 3.1.10.6 Buffer action: acidic buffer (ethanoic acid / ethanoate), equations from the notes.
import { C, t, tc, rect, finish, arrow } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-10-6';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 540, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(rect(130, 150, 640, 110, '#dce9e7', C.tealDark, 3, 14));
  o.push(tc(450, 192, 'CH₃COOH  ⇌  CH₃COO⁻ + H⁺', { size: 28, weight: 700 }));
  o.push(tc(450, 232, 'weak acid and its salt: both present in large amounts', { size: 16 }));
  // left case
  o.push(rect(90, 380, 330, 200, '#f6e3d3', C.rust, 3, 14));
  o.push(tc(255, 414, 'Acid added (H⁺)', { size: 20, weight: 700, fill: C.rust }));
  o.push(tc(255, 458, 'CH₃COO⁻ + H⁺ → CH₃COOH', { size: 19, weight: 700 }));
  o.push(tc(255, 500, 'equilibrium shifts left', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(255, 534, 'the H⁺ added is removed', { size: 15, fill: C.muted }));
  o.push(arrow(255, 372, 255, 270, { w: 4, color: C.rust, marker: 'ahR' }));
  // right case
  o.push(rect(480, 380, 330, 200, '#dce9e7', C.tealDark, 3, 14));
  o.push(tc(645, 414, 'Alkali added (OH⁻)', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(tc(645, 452, 'H⁺ + OH⁻ → H₂O', { size: 19, weight: 700 }));
  o.push(tc(645, 484, 'then CH₃COOH dissociates', { size: 17, weight: 700 }));
  o.push(tc(645, 516, 'equilibrium shifts right', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(645, 548, 'the H⁺ removed is replaced', { size: 15, fill: C.muted }));
  o.push(arrow(645, 372, 645, 270, { w: 4, color: C.tealDark, marker: 'ahT' }));
  o.push(tc(450, 624, 'Small additions change the ratio [CH₃COOH] : [CH₃COO⁻] very little, so pH changes very little.', { size: 15 }));
  return finish(o, 670, 'How an acidic buffer works', ['Ethanoic acid with ethanoate: the pH stays approximately constant when small amounts of acid or alkali are added, and on dilution (both concentrations fall by the same factor).']);
}
export const figures = [{ name: '01-acidic-buffer', after: '## Explaining an acidic buffer', svg: fig(),
  alt: 'Ethanoic acid and ethanoate in equilibrium: CH3COOH in equilibrium with CH3COO minus plus H plus. When acid is added, ethanoate reacts with H plus to form CH3COOH and the equilibrium shifts left. When alkali is added, H plus reacts with OH minus to form water and CH3COOH then dissociates so the equilibrium shifts right.',
  caption: 'Acidic buffer: added H⁺ is removed by CH₃COO⁻ (shift left); added OH⁻ removes H⁺ and CH₃COOH dissociates to replace it (shift right).' }];
