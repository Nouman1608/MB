// Figure for AQA GCSE Chemistry 8462, The Haber process: flow of the process.
import { C, t, tc, rect, line, arrow, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-the-haber-process-and-the-use-of-npk-fertilisers';
function fig() {
  const o = [];
  // feeds
  o.push(rect(50, 120, 180, 70, C.tealLight, C.tealDark, 3, 12)); o.push(tc(140, 150, 'Nitrogen, N₂', { size: 18, weight: 700, fill: C.tealDark })); o.push(tc(140, 174, 'from the air', { size: 15 }));
  o.push(rect(50, 230, 180, 70, C.tealLight, C.tealDark, 3, 12)); o.push(tc(140, 260, 'Hydrogen, H₂', { size: 18, weight: 700, fill: C.tealDark })); o.push(tc(140, 284, 'from natural gas', { size: 15 }));
  o.push(arrow(230, 155, 300, 195, { w: 3.5 })); o.push(arrow(230, 265, 300, 225, { w: 3.5 }));
  o.push(tc(340, 135, 'mixed 1 : 3 by volume', { size: 15, fill: C.muted }));
  // reactor
  o.push(rect(300, 150, 230, 120, C.cream, C.olive, 4, 14));
  o.push(tc(415, 186, 'Reactor', { size: 20, weight: 700, fill: C.olive })); o.push(tc(415, 214, 'iron catalyst', { size: 16 })); o.push(tc(415, 238, 'about 450 °C', { size: 16 })); o.push(tc(415, 260, 'about 200 atmospheres', { size: 15 }));
  // condenser
  o.push(arrow(530, 210, 600, 210, { w: 3.5 }));
  o.push(rect(600, 150, 170, 120, '#dfe9f6', C.blue, 4, 14));
  o.push(tc(685, 195, 'Condenser', { size: 20, weight: 700, fill: C.blue })); o.push(tc(685, 225, 'cooling: ammonia', { size: 16 })); o.push(tc(685, 247, 'liquefies', { size: 16 }));
  // product out of the bottom
  o.push(arrow(685, 270, 685, 340, { w: 3.5, color: C.rust, marker: 'ahR' }));
  o.push(rect(575, 345, 220, 56, '#f3d9c8', C.rust, 3, 12)); o.push(tc(685, 370, 'Liquid ammonia, NH₃', { size: 16, weight: 700, fill: C.rust })); o.push(tc(685, 391, 'run off', { size: 14 }));
  // recycle loop from condenser underside back to the reactor
  o.push(`<path d="M630,270 L630,320 L415,320 L415,280" fill="none" stroke="${C.tealDark}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahT)"/>`);
  o.push(tc(425, 346, 'Unreacted N₂ and H₂ recycled', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(rect(50, 430, 800, 64, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 468, 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   reversible, exothermic in the forward direction', { size: 18, weight: 700 }));
  return finish(o, 494, 'The Haber process', ['Volume ratio N₂ : H₂ : NH₃ = 1 : 3 : 2. The ammonia is used to make nitrogen-based fertilisers.']);
}
export const figures = [{
  name: '01-haber-process-flow', after: '### Process summary', svg: fig(),
  alt: 'Flow diagram of the Haber process. Nitrogen from the air and hydrogen from natural gas, in a 1 to 3 ratio by volume, enter a reactor with an iron catalyst at about 450 degrees Celsius and about 200 atmospheres. The gas mixture passes to a condenser where cooling makes ammonia liquefy; liquid ammonia is run off at the bottom. Unreacted nitrogen and hydrogen are recycled back to the reactor. The equation is N2 + 3H2 ⇌ 2NH3, reversible and exothermic in the forward direction.',
  caption: 'Haber process: N₂ and H₂ react over an iron catalyst; ammonia is condensed out and unreacted gases are recycled.' }];
