// Figure for Cambridge O Level Chemistry 5070, The mole and the Avogadro constant: conversions around amount in moles.
import { C, t, rect, line, box, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-the-mole-and-the-avogadro-constant';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 330, '#ffffff', C.panelEdge, 2.5, 14));
  // links first, boxes on top
  [[360, 196, 380, 232], [540, 196, 520, 232], [360, 336, 380, 300], [540, 336, 520, 300]].forEach(([a, b, c, d]) => o.push(line(a, b, c, d, C.tealDark, 3.5)));
  box(o, 370, 226, 160, 84, ['Amount', 'in moles'], { fill: C.cream, edge: C.olive, size: 20 });
  box(o, 70, 124, 290, 74, ['Mass in grams', 'amount = mass ÷ molar mass'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  box(o, 540, 124, 290, 74, ['Number of particles', 'particles = amount × 6.02 × 10²³'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  box(o, 70, 334, 290, 74, ['Gas volume at r.t.p.', 'volume (dm³) = amount × 24'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  box(o, 540, 334, 290, 74, ['Concentration', 'mol/dm³ = amount ÷ volume (dm³)'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  o.push(rect(50, 450, 800, 120, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 480, 'Three-step method', { size: 18, weight: 700, fill: C.tealDark }));
  lines(o, 70, 508, ['1. Convert to moles (from mass, gas volume, or concentration and volume).', '2. Use the ratio from the balanced equation.', '3. Convert back into the quantity asked for.'], 760, { size: 15.5, lh: 1.35 });
  return finish(o, 570, 'Amount in moles links four quantities', ['Conversions: cm³ ÷ 1000 = dm³. One mole of any gas at r.t.p. is 24 dm³ (24 000 cm³). The 24 dm³ value applies to gases only, never to liquids or solutions.']);
}
export const figures = [{
  name: '01-mole-conversions', after: '## One relationship, five uses', notesAfter: '## The three-step method for reacting quantities',
  check: ['24', '6.02', 'molar mass'], svg: fig(),
  alt: 'A hub diagram with amount in moles at the centre linked to four quantities. Amount = mass in grams ÷ molar mass. Number of particles = amount × 6.02 × 10²³. Gas volume in dm³ at r.t.p. = amount × 24. Concentration in mol/dm³ = amount ÷ volume in dm³. The three-step method: convert to moles, use the ratio from the balanced equation, then convert back into the quantity asked for. One mole of any gas at r.t.p. is 24 dm³, which is 24 000 cm³.',
  caption: 'Amount in moles links mass, particles, gas volume and concentration.' }];
