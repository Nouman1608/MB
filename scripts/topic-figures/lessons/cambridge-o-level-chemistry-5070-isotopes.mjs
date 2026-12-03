// Figure for Cambridge O Level Chemistry 5070, Isotopes: chlorine-35 and chlorine-37.
import { C, t, tc, rect, circ, arrow, box, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-isotopes';
function fig() {
  const o = [];
  [['^35^Cl', 'chlorine-35', '18', 60], ['^37^Cl', 'chlorine-37', '20', 470]].forEach(([sym, n, neu, x]) => {
    o.push(rect(x - 10, 100, 390, 250, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(tc(x + 185, 168, sym, { size: 58, weight: 700, fill: C.tealDark }));
    o.push(tc(x + 185, 200, n, { size: 16, fill: C.muted }));
    [['Protons', '17'], ['Neutrons', neu], ['Electrons (neutral atom)', '17']].forEach(([k, v], i) => {
      o.push(t(x + 20, 244 + i * 34, k, { size: 17 })); o.push(t(x + 320, 244 + i * 34, v, { size: 20, weight: 700, fill: k === 'Neutrons' ? C.rust : C.ink, anchor: 'end' }));
    });
  });
  o.push(rect(50, 370, 800, 170, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 402, 'Why the chemistry is the same', { size: 19, weight: 700, fill: C.tealDark }));
  [['same number', 'of protons'], ['same number', 'of electrons'], ['same electronic', 'configuration'], ['same chemical', 'properties']].forEach((s, i) => {
    const x = 70 + i * 196; box(o, x, 424, 168, 56, s, { fill: '#ffffff', edge: C.tealDark, head: false, size: 15 });
    if (i < 3) o.push(arrow(x + 170, 452, x + 194, 452, { w: 3 }));
  });
  o.push(t(70, 516, 'Neutrons affect mass only, not reactions.', { size: 16, weight: 700 }));
  return finish(o, 540, 'Isotopes of chlorine', ['Isotopes are different atoms of the same element that have the same number of protons but different numbers of neutrons. Neutrons = mass number − proton number.']);
}
export const figures = [{
  name: '01-chlorine-isotopes', after: '## Why isotopes have the same chemical properties', notesAfter: '## Same chemistry: the chain',
  check: ['chlorine', '35', '37'], svg: fig(),
  alt: 'Two isotopes of chlorine. Chlorine-35, symbol 35Cl, has 17 protons, 18 neutrons and 17 electrons in a neutral atom. Chlorine-37, symbol 37Cl, has 17 protons, 20 neutrons and 17 electrons. Same number of protons leads to the same number of electrons, the same electronic configuration and the same chemical properties. Neutrons affect mass only, not reactions.',
  caption: 'Chlorine-35 and chlorine-37 differ only in neutrons, so they have the same chemical properties.' }];
