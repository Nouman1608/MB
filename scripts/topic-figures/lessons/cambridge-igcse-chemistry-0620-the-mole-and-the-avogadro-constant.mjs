// Mass to gas volume in three moves (0620 3.3, Supplement).
import { C, t, rect, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-the-mole-and-the-avogadro-constant';
function fig() {
  const o = [];
  o.push(t(450, 128, 'Volume of CO₂ at r.t.p. from heating 4.2 g of magnesium carbonate (Mᵣ 84)', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 160, 'MgCO₃ → MgO + CO₂', { size: 26, weight: 700, anchor: 'middle' }));
  const steps = [
    ['1  Into moles', '4.2 ÷ 84', '0.050 mol MgCO₃', C.tealLight, C.tealDark],
    ['2  Ratio 1 : 1', 'MgCO₃ : CO₂', '0.050 mol CO₂', C.cream, C.olive],
    ['3  Out of moles', '0.050 × 24', '1.2 dm³ CO₂', '#dfe9f6', C.blue],
  ];
  steps.forEach(([h, a, b, fill, edge], i) => {
    const x = 40 + i * 290, w = 240;
    o.push(rect(x, 200, w, 190, fill, edge, 3, 14));
    o.push(t(x + w / 2, 236, h, { size: 19, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + w / 2, 292, a, { size: 26, weight: 700, anchor: 'middle' }));
    o.push(t(x + w / 2, 350, b, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    if (i < 2) o.push(arrow(x + w + 6, 295, x + 290 - 6, 295, { color: C.ink, w: 4 }));
  });
  o.push(t(450, 424, '1.2 dm³ = 1200 cm³', { size: 18, anchor: 'middle', fill: C.muted }));
  o.push(rect(40, 450, 820, 130, '#ffffff', C.tealDark, 2.5, 12));
  o.push(t(60, 482, 'Tools (Extended)', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(60, 514, 'n = m ÷ M        V(gas, dm³) = n × 24        particles = n × 6.02 × 10²³', { size: 18 }));
  o.push(t(60, 544, 'n = c × V(dm³)        1 dm³ = 1000 cm³', { size: 18 }));
  o.push(t(60, 570, 'Core: concentration is measured in g/dm³ or mol/dm³.', { size: 16, fill: C.muted }));
  return done(o, 610, 'From mass to gas volume in three moves (Extended)');
}
export const figures = [{
  name: '01-mass-to-gas-volume', after: '## Worked examples', svg: fig(),
  alt: 'Three moves for the volume of carbon dioxide from heating 4.2 g of magnesium carbonate, Mr 84, in MgCO3 giving MgO plus CO2. Into moles: 4.2 divided by 84 is 0.050 mol of magnesium carbonate. Ratio 1 to 1: 0.050 mol of carbon dioxide. Out of moles: 0.050 times 24 is 1.2 dm3, which is 1200 cm3. Extended tools: n equals m divided by M, gas volume equals n times 24, particles equal n times 6.02 times 10 to the 23. Core: concentration is measured in g/dm3 or mol/dm3.',
  caption: 'Every calculation in three moves: into moles, use the ratio, out of moles (Extended).' }];
