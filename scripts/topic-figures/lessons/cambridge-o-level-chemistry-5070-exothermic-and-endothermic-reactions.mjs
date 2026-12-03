// Figure for Cambridge O Level Chemistry 5070, Exothermic and endothermic reactions: reaction pathway diagrams.
import { C, t, rect, line, dash, arrow, path, axes2, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-exothermic-and-endothermic-reactions';
function profile(o, x0, exo) {
  axes2(o, x0, 470, 340, 290, 'Progress of reaction', 'Energy');
  const r = exo ? 280 : 400, p = exo ? 400 : 300, pk = 190, xs = x0 + 20;
  const hump = (peak) => `M${xs},${r} L${xs + 50},${r} C${xs + 100},${r} ${xs + 100},${peak} ${xs + 150},${peak} C${xs + 200},${peak} ${xs + 200},${p} ${xs + 250},${p} L${xs + 270},${p}`;
  o.push(path(hump(pk), { w: 4, stroke: C.tealDark }));
  if (exo) o.push(path(`M${xs + 50},${r} C${xs + 100},${r} ${xs + 100},${235} ${xs + 150},${235} C${xs + 200},${235} ${xs + 200},${p} ${xs + 250},${p}`, { w: 3, stroke: C.rust }));
  o.push(t(xs, r + 24, 'Reactants', { size: 15, weight: 700 }));
  o.push(t(xs + 175, p + 26, 'Products', { size: 15, weight: 700 }));
  // Ea: from the reactant level up to the top of the hump
  o.push(arrow(xs + 150, r - 2, xs + 150, pk + 3, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(t(xs + 140, exo ? 226 : (r + pk) / 2 + 12, 'Ea', { size: 18, weight: 700, fill: C.olive, anchor: 'end' }));
  // ΔH: from the reactant level to the product level
  const xd = xs + 285;
  o.push(dash(xs + 50, r, xd + 10, r, C.muted, 2)); o.push(dash(xs + 270, p, xd + 10, p, C.muted, 2));
  o.push(arrow(xd, r + (exo ? 3 : -3), xd, p + (exo ? -3 : 3), { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(xd + 12, (r + p) / 2 + 6, 'ΔH', { size: 18, weight: 700, fill: C.rust }));
}
function fig() {
  const o = [];
  o.push(rect(50, 100, 400, 490, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(rect(470, 100, 400, 490, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 134, 'Exothermic', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(490, 134, 'Endothermic', { size: 20, weight: 700, fill: C.tealDark }));
  profile(o, 70, true); profile(o, 490, false);
  o.push(t(70, 160, 'ΔH negative: products lower than reactants', { size: 14.5 }));
  o.push(t(490, 160, 'ΔH positive: products higher than reactants', { size: 14.5 }));
  o.push(line(70, 528, 104, 528, C.rust, 4)); o.push(t(112, 533, 'with a catalyst: lower hump, same ΔH', { size: 14.5, fill: C.rust, weight: 700 }));
  o.push(t(70, 564, 'Thermal energy is given out; surroundings get hotter.', { size: 14.5 }));
  o.push(t(490, 564, 'Thermal energy is taken in; surroundings get colder.', { size: 14.5 }));
  return finish(o, 590, 'Reaction pathway diagrams', ['ΔH = product energy − reactant energy. Ea = peak energy − reactant energy. A catalyst lowers Ea but does not change ΔH.']);
}
export const figures = [{
  name: '01-reaction-pathway-diagrams', after: '## Reaction pathway diagrams', notesAfter: '## Pathway diagram checklist',
  check: ['activation energy', 'catalyst'], svg: fig(),
  alt: 'Two reaction pathway diagrams with energy on the vertical axis and progress of reaction on the horizontal axis. Exothermic: the reactant line is high on the left, one smooth hump rises above it, and the product line is lower on the right; Ea is an arrow from the reactant line up to the top of the hump and ΔH is a downward arrow from reactants to products, so ΔH is negative and surroundings get hotter. A second, lower hump marks a catalyst with the same ΔH. Endothermic: the product line is higher than the reactant line, ΔH is an upward arrow and positive, and surroundings get colder.',
  caption: 'Exothermic and endothermic pathways: Ea from the reactants to the top of the hump, ΔH from reactants to products.' }];
