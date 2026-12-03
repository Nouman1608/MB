// Figure for Cambridge O Level Chemistry 5070, Noble gases: full outer shells of helium, neon and argon.
import { C, t, tc, rect, arrow, box, shells, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-noble-gases';
function fig() {
  const o = [];
  const gas = [['Helium', [2], '2', 'He'], ['Neon', [2, 8], '2,8', 'Ne'], ['Argon', [2, 8, 8], '2,8,8', 'Ar']];
  gas.forEach(([n, c, cfg, sym], i) => {
    const x = 50 + i * 272;
    o.push(rect(x, 100, 256, 300, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(tc(x + 128, 130, `${n}: ${cfg}`, { size: 18, weight: 700, fill: C.tealDark }));
    shells(o, x + 128, 258, c, { r0: 34, step: 30, nucleus: sym, nr: 20, nsize: 14, outer: C.ink });
    o.push(tc(x + 128, 388, 'full outer shell', { size: 15, weight: 700 }));
  });
  o.push(rect(50, 420, 800, 130, C.tealLight, C.tealDark, 3, 14));
  box(o, 70, 440, 200, 90, ['Full outer shell'], { fill: '#ffffff', edge: C.tealDark, size: 16 });
  o.push(arrow(272, 485, 314, 485, { w: 3.5 }));
  box(o, 316, 440, 250, 90, ['No tendency to lose,', 'gain or share', 'electrons'], { fill: '#ffffff', edge: C.tealDark, head: false, size: 15 });
  o.push(arrow(568, 485, 610, 485, { w: 3.5 }));
  box(o, 612, 440, 220, 90, ['Unreactive', 'monatomic: single atoms'], { fill: C.cream, edge: C.olive, size: 16 });
  return finish(o, 550, 'Noble gases: why they are unreactive', ['Helium has two outer electrons, not eight: its only shell is full. Only weak forces act between the separate atoms, so the boiling points are very low and the noble gases are gases at r.t.p.']);
}
export const figures = [{
  name: '01-noble-gas-shells', after: '## Why they are unreactive', notesAfter: '## Configurations to know',
  check: ['full outer shell', 'monatomic'], svg: fig(),
  alt: 'Electron shell diagrams of helium (configuration 2), neon (2,8) and argon (2,8,8), each with a full outer shell. A full outer shell means no tendency to lose, gain or share electrons, so the noble gases are unreactive and monatomic, existing as single atoms. Only weak forces act between the separate atoms, giving very low boiling points, so they are gases at r.t.p.',
  caption: 'Helium, neon and argon each have a full outer shell, so they are unreactive and monatomic.' }];
