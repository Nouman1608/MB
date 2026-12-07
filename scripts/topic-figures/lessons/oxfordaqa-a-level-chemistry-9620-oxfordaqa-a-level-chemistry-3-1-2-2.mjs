// OxfordAQA A-level Chemistry 9620 3.1.2.2 The mole and the Avogadro constant: from mass to number of atoms (notes example).
import { C, t, tc, rect, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-2-2';
function fig() {
  const o = [];
  const bx = [['7.10 g Cl₂', 'mass'], ['0.100 mol Cl₂', 'amount of Cl₂'], ['0.200 mol Cl atoms', 'amount of atoms'], ['1.20 × 10²³ atoms', 'number of atoms']];
  const w = 170, gap = 40, x0 = 50, y = 170;
  bx.forEach(([a, b], i) => {
    const x = x0 + i * (w + gap);
    o.push(rect(x, y, w, 86, i === 3 ? C.cream : C.tealLight, i === 3 ? C.olive : C.tealDark, 3, 12));
    o.push(tc(x + w / 2, y + 40, a, { size: 17, weight: 700 })); o.push(tc(x + w / 2, y + 66, b, { size: 14, fill: C.muted }));
  });
  [['÷ Mr', '÷ 71.0'], ['× 2', '2 Cl per Cl₂'], ['× L', '6.02 × 10²³']].forEach(([a, b], i) => {
    const xa = x0 + i * (w + gap) + w + 3, xb = xa + gap - 6;
    o.push(`<line x1="${xa}" y1="${y + 43}" x2="${xb}" y2="${y + 43}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
    o.push(tc((xa + xb) / 2, y - 40, a, { size: 18, weight: 700, fill: C.rust }));
    o.push(tc((xa + xb) / 2, y - 16, b, { size: 13, fill: C.muted }));
  });
  o.push(rect(50, 300, 800, 150, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 336, 'Equations to choose from', { size: 20, weight: 700, fill: C.tealDark }));
  [['Mass:', 'n = m ÷ Mr'], ['Particles:', 'N = n × L, with L = 6.02 × 10²³ mol⁻¹'], ['Solution:', 'n = c × V (V in dm³)']].forEach(([a, b], i) => {
    o.push(t(70, 372 + i * 30, a, { size: 17, weight: 700 })); o.push(t(190, 372 + i * 30, b, { size: 17 }));
  });
  return finish(o, 450, 'The mole links mass, amount and number of particles', ['Always name the particle: 7.10 g of Cl₂ (Mr 71.0) is 0.100 mol of Cl₂, but 0.200 mol of Cl atoms, because each molecule has two atoms.']);
}
export const figures = [{ name: '01-mass-to-atoms', after: '## The three core relationships', svg: fig(),
  alt: 'A chain of four boxes. 7.10 g of Cl2 is divided by Mr 71.0 to give 0.100 mol of Cl2; multiplying by 2 gives 0.200 mol of Cl atoms; multiplying by the Avogadro constant 6.02 times 10 to the 23 gives 1.20 times 10 to the 23 atoms. Below are the equations n equals m over Mr, N equals n times L and n equals c times V.',
  caption: '7.10 g of Cl₂ is 0.100 mol of Cl₂, 0.200 mol of Cl atoms and 1.20 × 10²³ atoms.' }];
