// Figure for OxfordAQA IGCSE Chemistry 9202, The mole concept: mass, moles and particles.
import { C, t, tc, rect, arrow, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-the-mole-concept';
function fig() {
  const o = []; const w = 220, h = 120, y = 190, xs = [50, 340, 630];
  const items = [['Mass', 'in grams'], ['Moles', 'in mol'], ['Particles', 'atoms, molecules']];
  const cols = [[C.tealLight, C.tealDark], [C.cream, C.olive], ['#dfe9f6', C.blue]];
  xs.forEach((x, i) => {
    o.push(rect(x, y, w, h, cols[i][0], cols[i][1], 3, 14));
    o.push(tc(x + w / 2, y + 52, items[i][0], { size: 26, weight: 700, fill: cols[i][1] }));
    o.push(tc(x + w / 2, y + 86, items[i][1], { size: 16 })); if (i === 2) o.push(tc(x + w / 2, y + 106, 'or formula units', { size: 16 }));
  });
  const up = (x1, x2, s) => { o.push(arrow(x1, 168, x2, 168, { color: C.tealDark, marker: 'ahT', w: 4 })); o.push(tc((x1 + x2) / 2, 148, s, { size: 18, weight: 700, fill: C.tealDark })); };
  const dn = (x1, x2, s) => { o.push(arrow(x1, 342, x2, 342, { color: C.rust, marker: 'ahR', w: 4 })); o.push(tc((x1 + x2) / 2, 378, s, { size: 18, weight: 700, fill: C.rust })); };
  up(200, 410, '÷ Mᵣ'); up(490, 700, '× 6.02 × 10²³');
  dn(410, 200, '× Mᵣ'); dn(700, 490, '÷ 6.02 × 10²³');
  o.push(rect(50, 410, 800, 96, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 444, 'One mole of a substance has a mass equal to its Mᵣ in grams, for example 32 g of O₂ (Mᵣ 32).', { size: 16 }));
  o.push(t(70, 476, 'One mole contains 6.02 × 10²³ particles: Avogadro’s constant, 6.02 × 10²³ per mol.', { size: 16 }));
  return finish(o, 506, 'Mass, moles and particles', ['Always go mass to moles to particles, or the reverse; moles is the middle step.']);
}
export const figures = [{
  name: '01-mass-moles-particles', after: '## The two key equations', svg: fig(),
  alt: 'Three boxes in a row: mass in grams, moles, and particles. Arrows above run left to right: divide by Mᵣ to go from mass to moles, and multiply by 6.02 × 10²³ to go from moles to particles. Arrows below run right to left: divide by 6.02 × 10²³ to go from particles to moles, and multiply by Mᵣ to go from moles to mass. One mole of a substance has a mass equal to its Mᵣ in grams, for example 32 g of O₂, and contains 6.02 × 10²³ particles, Avogadro constant.',
  caption: 'Mass to moles to particles, and back, using Mᵣ and 6.02 × 10²³.' }];
