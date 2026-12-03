// Figure for Cambridge O Level Chemistry 5070, Reversible reactions and equilibrium: the Haber and Contact processes side by side.
import { C, t, tc, rect, kv, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-reversible-reactions-and-equilibrium';
function fig() {
  const o = [];
  const cards = [
    { x: 50, head: 'Haber process: ammonia', fill: C.tealLight, edge: C.tealDark, eq: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', rows: [
      ['Sources', 'nitrogen from air; hydrogen from methane'], ['Temperature', '450 °C'], ['Pressure', '20 000 kPa / 200 atm'], ['Catalyst', 'iron'], ['Gas molecules', '4 → 2; forward reaction exothermic'], ['Pressure choice', 'yield needs high pressure']] },
    { x: 460, head: 'Contact process: SO₃', fill: C.cream, edge: C.olive, eq: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', rows: [
      ['Sources', 'SO₂ from burning sulfur or roasting sulfide ores; O₂ from air'], ['Temperature', '450 °C'], ['Pressure', '200 kPa / 2 atm'], ['Catalyst', 'vanadium(V) oxide'], ['Gas molecules', '3 → 2; forward reaction exothermic'], ['Pressure choice', 'yield already high at low pressure']] },
  ];
  cards.forEach((c) => {
    o.push(rect(c.x, 100, 390, 470, c.fill, c.edge, 3, 14));
    o.push(t(c.x + 18, 136, c.head, { size: 20, weight: 700, fill: c.edge }));
    o.push(rect(c.x + 14, 152, 362, 46, '#ffffff', C.panelEdge, 2, 8)); o.push(tc(c.x + 195, 183, c.eq, { size: 18, weight: 700 }));
    kv(o, c.x + 18, 214, 132, 236, c.rows, { size: 15, rowH: [82, 46, 46, 46, 62, 62], edge: c.edge });
  });
  return finish(o, 570, 'Two equilibrium processes', ['At equilibrium the forward and reverse rates are equal and concentrations are constant (not equal). A catalyst never changes the yield; it only reaches equilibrium sooner.']);
}
export const figures = [{
  name: '01-haber-and-contact', after: '## The Contact process', notesAfter: '## Haber and Contact side by side',
  check: ['450', 'vanadium', 'iron'], svg: fig(),
  alt: 'Two cards compare the Haber and Contact processes. Haber: N₂(g) + 3H₂(g) ⇌ 2NH₃(g); nitrogen from air and hydrogen from methane; 450 °C; 20 000 kPa (200 atm); iron catalyst; 4 gas molecules become 2 and the forward reaction is exothermic; the yield needs high pressure. Contact: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g); SO₂ from burning sulfur or roasting sulfide ores and O₂ from air; 450 °C; 200 kPa (2 atm); vanadium(V) oxide catalyst; 3 gas molecules become 2 and the forward reaction is exothermic; the yield is already high at low pressure.',
  caption: 'Haber and Contact processes: equations, sources and conditions.' }];
