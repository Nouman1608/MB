// Figure for Cambridge O Level Chemistry 5070, Elements, compounds and mixtures: classifying particle diagrams.
import { C, t, tc, rect, circ, line, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-elements-compounds-and-mixtures';
const A = '#d4b02e', B = '#6aa0d8';
const atom = (o, x, y, col) => o.push(circ(x, y, 10, col, C.ink, 2));
const mol = (o, x, y, c1, c2, ang) => {
  const dx = Math.round(Math.cos(ang) * 10), dy = Math.round(Math.sin(ang) * 10);
  o.push(line(x - dx, y - dy, x + dx, y + dy, C.ink, 3)); atom(o, x - dx, y - dy, c1); atom(o, x + dx, y + dy, c2);
};
const panels = [
  { head: 'Element', sub: 'single identical atoms', draw: (o, x, y) => [[20, 24], [66, 20], [100, 52], [34, 62], [78, 88], [28, 100]].forEach(([a, b]) => atom(o, x + a, y + b, A)) },
  { head: 'Element', sub: 'identical two-atom molecules, both atoms the same', draw: (o, x, y) => [[34, 26, 0.3], [88, 40, 1.2], [30, 74, 2.2], [86, 92, 0.2]].forEach(([a, b, g]) => mol(o, x + a, y + b, A, A, g)) },
  { head: 'Compound', sub: 'identical molecules made of different atoms', draw: (o, x, y) => [[34, 28, 0.3], [88, 40, 1.2], [30, 76, 2.2], [88, 92, 0.2]].forEach(([a, b, g]) => mol(o, x + a, y + b, A, B, g)) },
  { head: 'Mixture of elements', sub: 'two kinds of element molecule', draw: (o, x, y) => { [[34, 28, 0.3], [30, 82, 2.2]].forEach(([a, b, g]) => mol(o, x + a, y + b, A, A, g)); [[88, 40, 1.2], [88, 94, 0.4]].forEach(([a, b, g]) => mol(o, x + a, y + b, B, B, g)); } },
  { head: 'Mixture of an element and a compound', sub: 'element molecules and compound molecules', draw: (o, x, y) => { [[34, 28, 0.3], [30, 82, 2.2]].forEach(([a, b, g]) => mol(o, x + a, y + b, A, A, g)); [[88, 40, 1.2], [88, 94, 0.4]].forEach(([a, b, g]) => mol(o, x + a, y + b, A, B, g)); } },
];
function fig() {
  const o = [];
  const w = 150, gap = 12, x0 = 50;
  panels.forEach((p, i) => {
    const x = x0 + i * (w + gap), y = 120;
    o.push(rect(x, y, w, 130, '#ffffff', C.tealDark, 3, 8));
    p.draw(o, x + 6, y + 4);
    o.push(rect(x, y + 142, w, 170, C.tealLight, C.tealDark, 2, 10));
    const yy = lines(o, x + 10, y + 168, [[p.head, { weight: 700, fill: C.tealDark, size: 17 }]], w - 20, { size: 17, lh: 1.25 });
    lines(o, x + 10, yy + 2, [p.sub], w - 20, { size: 14, lh: 1.3 });
  });
  o.push(circ(70, 460, 10, A, C.ink, 2)); o.push(t(88, 466, 'one kind of atom', { size: 15 }));
  o.push(circ(260, 460, 10, B, C.ink, 2)); o.push(t(278, 466, 'a different kind of atom', { size: 15 }));
  o.push(t(70, 498, 'Joined circles are atoms chemically bonded in one molecule.', { size: 15, fill: C.muted }));
  o.push(rect(50, 524, 800, 110, C.cream, C.olive, 3, 14));
  lines(o, 70, 554, [['1. Count the kinds of particle in the box. One kind = pure substance. More than one = mixture.', { weight: 700 }], ['2. Look inside each particle. All atoms identical = element. Different atoms bonded = compound.', { weight: 700 }]], 790, { size: 14.5, lh: 1.6 });
  return finish(o, 634, 'Classifying particle diagrams', ['Molecules made of one kind of atom (O₂, N₂, H₂, Cl₂, O₃) are elements, not compounds. Solutions and alloys are mixtures, however uniform they look.']);
}
export const figures = [{
  name: '01-particle-diagram-boxes', after: '## Classifying particle diagrams', notesAfter: '## Particle-diagram rules',
  check: ['mixture', 'compound', 'element'], svg: fig(),
  alt: 'Five particle-diagram boxes. Single identical atoms: an element. Identical two-atom molecules with both atoms the same: an element. Identical molecules made of two different atoms: a compound. Two kinds of element molecule: a mixture of elements. Element molecules together with compound molecules: a mixture of an element and a compound. A key shows two circle colours for two kinds of atom. Rule 1: count the kinds of particle; one kind is a pure substance, more than one is a mixture. Rule 2: look inside each particle; identical atoms mean an element, different atoms bonded mean a compound.',
  caption: 'Count the kinds of particle, then look inside each particle to classify a diagram.' }];
