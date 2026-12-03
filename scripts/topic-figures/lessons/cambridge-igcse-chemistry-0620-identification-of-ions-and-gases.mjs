// Gas tests and flame tests (0620 12.5 / 12.6).
import { C, t, rect, circ, band, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-identification-of-ions-and-gases';
function fig() {
  const o = [];
  // gas tests
  band(o, 40, 110, 520, 'Gas tests', C.tealDark, { size: 20, h: 42 });
  const gh = [['Gas', 52], ['Test', 170], ['Result', 380]];
  gh.forEach(([h, x]) => o.push(t(x, 176, h, { size: 16, weight: 700, fill: C.muted })));
  const gases = [
    ['NH₃', 'damp red litmus paper', 'turns blue'],
    ['CO₂', 'limewater', 'turns milky'],
    ['Cl₂', 'damp litmus paper', 'bleached'],
    ['H₂', 'lighted splint', 'pops'],
    ['O₂', 'glowing splint', 'relights'],
    ['SO₂', 'acidified KMnO₄(aq)', 'purple → colourless'],
  ];
  gases.forEach((g, i) => {
    const y = 190 + i * 58;
    o.push(rect(40, y, 520, 50, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(52, y + 33, g[0], { size: 22, weight: 700, fill: C.tealDark }));
    o.push(t(170, y + 33, g[1], { size: 17 }));
    o.push(t(380, y + 33, g[2], { size: 17, weight: 700 }));
  });
  // flame tests
  band(o, 590, 110, 270, 'Flame test colours', C.olive, { size: 20, h: 42 });
  const fl = [['Li⁺', 'red', '#d9453a'], ['Na⁺', 'yellow', '#f2d84a'], ['K⁺', 'lilac', '#b79ad6'], ['Ca²⁺', 'orange-red', '#e0592a'], ['Ba²⁺', 'light green', '#9bd18a'], ['Cu²⁺', 'blue-green', '#2fa59a']];
  fl.forEach(([ion, name, col], i) => {
    const y = 172 + i * 58;
    o.push(rect(590, y, 270, 50, '#ffffff', C.panelEdge, 2, 8));
    o.push(circ(622, y + 25, 15, col, C.ink, 2.5));
    o.push(t(654, y + 33, ion, { size: 21, weight: 700 }));
    o.push(t(730, y + 33, name, { size: 17 }));
  });
  o.push(t(450, 556, 'Memory aids: the two reds are Li (red) and Ca (orange-red); the two greens are Ba (light green) and Cu (blue-green).', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 590, 'Tests for gases and flame test colours');
}
export const figures = [{
  name: '01-gas-and-flame-tests', after: '## Flame tests', svg: fig(),
  alt: 'Gas tests: ammonia turns damp red litmus paper blue; carbon dioxide turns limewater milky; chlorine bleaches damp litmus paper; hydrogen pops with a lighted splint; oxygen relights a glowing splint; sulfur dioxide turns acidified potassium manganate(VII) from purple to colourless. Flame test colours: lithium red, sodium yellow, potassium lilac, calcium orange-red, barium light green, copper blue-green.',
  caption: 'Gas tests and flame test colours for the ions and gases on the 0620 list.' }];
