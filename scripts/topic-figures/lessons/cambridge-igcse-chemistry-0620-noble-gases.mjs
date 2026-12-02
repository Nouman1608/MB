// Electron shells of helium, neon and argon (0620 8.5).
import { C, t, rect, shells, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-noble-gases';
function fig() {
  const o = [];
  const items = [['Helium', 2, [2], 'He', 'full outer shell of two'], ['Neon', 10, [2, 8], 'Ne', 'full outer shell of eight'], ['Argon', 18, [2, 8, 8], 'Ar', 'full outer shell of eight']];
  items.forEach(([name, z, counts, sym, desc], i) => {
    const x = 40 + i * 280;
    o.push(rect(x, 100, 260, 390, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(x + 130, 136, `${name} (proton number ${z})`, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
    shells(o, x + 130, 280, counts, { r0: 40, step: 30, nr: 26, nucleus: sym, nsize: 18, outer: C.rust });
    o.push(t(x + 130, 428, `Configuration ${counts.join(',')}`, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(x + 130, 456, desc, { size: 16, anchor: 'middle', fill: C.muted }));
  });
  o.push(rect(40, 510, 820, 86, C.tealLight, C.tealDark, 2.5, 12));
  wtext(o, 450, 538, 'Group VIII: unreactive, monatomic gases. A full outer shell means no tendency to lose, gain or share electrons.', 740, { size: 16, weight: 700, anchor: 'middle' });
  o.push(t(450, 578, 'Outer-shell electrons are shown in red.', { size: 15, anchor: 'middle', fill: C.muted }));
  return done(o, 626, 'Noble gases have full outer shells');
}
export const figures = [{
  name: '01-he-ne-ar-shells', after: '## The members of the group', svg: fig(),
  alt: 'Electron shell diagrams of three noble gases. Helium, proton number 2, has configuration 2, a full outer shell of two. Neon, proton number 10, has configuration 2,8. Argon, proton number 18, has configuration 2,8,8. Each has a full outer shell, so noble gases are unreactive, monatomic gases in Group VIII with no tendency to lose, gain or share electrons.',
  caption: 'Helium (2), neon (2,8) and argon (2,8,8) each have a full outer shell, which is why they are unreactive.' }];
