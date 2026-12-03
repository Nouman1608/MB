// Reaction pathway diagrams for exothermic and endothermic reactions (0620 5.1).
import { C, t, panel, path, arrow, line, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-exothermic-and-endothermic-reactions';
function profile(o, ox, title, yR, yP, yPk, colr, notes) {
  o.push(panel(ox, 100, 405, 470));
  o.push(t(ox + 202, 136, title, { size: 22, weight: 700, anchor: 'middle', fill: colr }));
  const x0 = ox + 50;
  o.push(`<line x1="${x0}" y1="460" x2="${x0}" y2="160" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="460" x2="${ox + 380}" y2="460" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(x0 + 6, 156, 'energy', { size: 16, weight: 700 }));
  o.push(t(ox + 380, 486, 'progress of reaction', { size: 16, weight: 700, anchor: 'end' }));
  const d = `M${x0 + 12},${yR} L${x0 + 68},${yR} C${x0 + 108},${yR} ${x0 + 108},${yPk} ${x0 + 148},${yPk} C${x0 + 188},${yPk} ${x0 + 188},${yP} ${x0 + 228},${yP} L${x0 + 280},${yP}`;
  o.push(path(d, { stroke: colr, w: 5 }));
  // dashed level guides stop before the arrows
  o.push(`<line x1="${x0 + 68}" y1="${yR}" x2="${x0 + 148}" y2="${yR}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="${x0 + 228}" y1="${yR}" x2="${x0 + 310}" y2="${yR}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`);
  // Ea arrow (reactants level up to the peak)
  o.push(arrow(x0 + 148, yR, x0 + 148, yPk + 12, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(t(x0 + 140, (yR + yPk) / 2 + 6, 'Ea', { size: 20, weight: 700, anchor: 'end', fill: C.olive }));
  // dH arrow
  o.push(arrow(x0 + 310, yR, x0 + 310, yP + (yP > yR ? -4 : 4), { color: colr, marker: yP > yR ? 'ahT' : 'ahR', w: 3 }));
  o.push(t(x0 + 320, (yR + yP) / 2 + 6, 'ΔH', { size: 20, weight: 700, fill: colr }));
  o.push(t(x0 + 12, yR + 28, 'reactants', { size: 17, weight: 700 }));
  o.push(t(x0 + 256, yP + (yP > yR ? 28 : -12), 'products', { size: 17, weight: 700, anchor: 'middle' }));
  notes.forEach((s, i) => o.push(t(ox + 202, 520 + i * 22, s, { size: 16, anchor: 'middle', fill: i ? C.muted : C.ink, weight: i ? 400 : 700 })));
}
function fig() {
  const o = [];
  profile(o, 40, 'Exothermic', 270, 380, 190, C.tealDark, ['products below reactants; ΔH negative', 'surroundings: temperature increases']);
  profile(o, 455, 'Endothermic', 380, 270, 190, C.rust, ['products above reactants; ΔH positive', 'surroundings: temperature decreases']);
  o.push(t(450, 604, 'Supplement: the ΔH and Ea labels. Ea is the minimum energy colliding particles must have to react.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 630, 'Reaction pathway diagrams');
}
export const figures = [{
  name: '01-pathway-diagrams', after: '## Reading a reaction pathway diagram (Core)', svg: fig(),
  alt: 'Two reaction pathway diagrams of energy against progress of reaction. Exothermic: the products are below the reactants, delta H is negative and the temperature of the surroundings increases. Endothermic: the products are above the reactants, delta H is positive and the temperature of the surroundings decreases. In both, one hump with the activation energy Ea shown from the reactants up to the peak (Supplement labels).',
  caption: 'Exothermic and endothermic pathway diagrams; the ΔH and Ea labels are Supplement.' }];
