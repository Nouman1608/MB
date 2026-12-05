// Figure for AQA A-level Chemistry 7405, The mole and the Avogadro constant: from a mass to a number of atoms.
import { C, t, tc, rect, arrow, finish, lines, card } from './_aqa-chem-c04-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-the-mole-and-the-avogadro-constant';
function fig() {
  const o = [];
  const boxes = [['0.800 g of methane, CH₄', 'Mᵣ = 16.0'], ['n = 0.0500 mol of molecules', ''], ['0.250 mol of atoms', '5 atoms in each CH₄'], ['1.51 × 10²³ atoms', '']];
  const ops = ['÷ Mᵣ  (16.0)', '× 5  (atoms per molecule)', '× L  (6.022 × 10²³ mol⁻¹)'];
  const bh = 66, gap = 56, x = 70, w = 400;
  boxes.forEach(([a, b], i) => {
    const y = 130 + i * (bh + gap), last = i === 3;
    o.push(rect(x, y, w, bh, last ? C.cream : C.tealLight, last ? C.olive : C.tealDark, 3, 14));
    o.push(tc(x + w / 2, y + (b ? 29 : 40), a, { size: 20, weight: 700 }));
    if (b) o.push(tc(x + w / 2, y + 53, b, { size: 16, fill: C.muted }));
    if (i < 3) {
      o.push(arrow(x + w / 2, y + bh + 4, x + w / 2, y + bh + gap - 4, { w: 3.5 }));
      o.push(t(x + w / 2 + 20, y + bh + gap / 2 + 7, ops[i], { size: 17, weight: 700, fill: C.tealDark }));
    }
  });
  card(o, 520, 130, 330, 432, 'Core relationships', '#ffffff', C.tealDark);
  let y = 192;
  for (const r of ['n = m ÷ Mᵣ', 'm = n × Mᵣ', 'N = n × L', 'n = N ÷ L', 'n = c × V  (V in dm³)']) { o.push(t(544, y, r, { size: 21, weight: 700 })); y += 42; }
  lines(o, 544, y + 4, ['L is the Avogadro constant, 6.022 × 10²³ mol⁻¹. Multiply by L only when a number of particles is wanted, not an amount.'], 285, { size: 15.5, lh: 1.35, fill: C.muted });
  return finish(o, 576, 'The mole: from mass to number of atoms', ['0.800 g of methane (Mᵣ 16.0) is 0.0500 mol of molecules; each molecule has 5 atoms, so the atoms are 5 × 0.0500 × 6.022 × 10²³ = 1.51 × 10²³.']);
}
export const figures = [{
  name: '01-mass-to-atoms', after: '## "Which particle?": the mole applied to different entities', svg: fig(),
  alt: 'Flow from mass to number of atoms for 0.800 g of methane, CH4, Mr 16.0. Divide by Mr to get 0.0500 mol of molecules; multiply by 5 atoms per molecule to get 0.250 mol of atoms; multiply by the Avogadro constant 6.022 x 10^23 per mol to get 1.51 x 10^23 atoms. A side panel lists n = m / Mr, N = n x L and n = c x V.',
  caption: 'From mass to atoms: 0.800 g of CH₄ → 0.0500 mol → 0.250 mol of atoms → 1.51 × 10²³ atoms.' }];
