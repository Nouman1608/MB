// Particle diagrams of an element, a compound and a mixture (0620 2.1).
import { C, t, rect, circ, wtext, key, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-elements-compounds-and-mixtures';
const A = C.teal, B = C.mustard, R = 13;
// a bonded pair centred (cx,cy), angle in degrees
function pair(o, cx, cy, ang, f1, f2) {
  const a = (ang * Math.PI) / 180, dx = Math.cos(a) * R, dy = Math.sin(a) * R;
  o.push(circ(cx - dx, cy - dy, R, f1, C.ink, 2.5)); o.push(circ(cx + dx, cy + dy, R, f2, C.ink, 2.5));
}
function fig() {
  const o = [];
  const boxes = [
    { x: 40, head: 'Element', sub: 'atoms of one type only', draw: (cx, cy) => { [[-42, -50], [36, -44], [-38, 0], [30, 8], [-34, 52], [38, 52]].forEach(([dx, dy]) => o.push(circ(cx + dx, cy + dy, R, A, C.ink, 2.5))); } },
    { x: 260, head: 'Element', sub: 'identical molecules, every atom the same type', draw: (cx, cy) => { [[-38, -50, 15], [38, -46, -18], [-40, 2, -8], [36, 4, 25], [-36, 54, -20], [40, 52, 10]].forEach(([dx, dy, a]) => pair(o, cx + dx, cy + dy, a, A, A)); } },
    { x: 480, head: 'Compound', sub: 'identical molecules, different atoms joined', draw: (cx, cy) => { [[-38, -50, 15], [38, -46, -18], [-40, 2, -8], [36, 4, 25], [-36, 54, -20], [40, 52, 10]].forEach(([dx, dy, a]) => pair(o, cx + dx, cy + dy, a, A, B)); } },
    { x: 700, head: 'Mixture', sub: 'two or more kinds of particle', draw: (cx, cy) => { [[-38, -50, 15, 0], [38, -46, -18, 1], [-40, 2, -8, 1], [36, 4, 25, 0], [-36, 54, -20, 0], [40, 52, 10, 1]].forEach(([dx, dy, a, k]) => pair(o, cx + dx, cy + dy, a, A, k ? B : A)); } },
  ];
  boxes.forEach((b) => {
    const w = 160;
    o.push(rect(b.x, 110, w, 170, '#ffffff', C.panelEdge, 2.5, 12));
    b.draw(b.x + w / 2, 190);
    o.push(t(b.x + w / 2, 312, b.head, { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
    wtext(o, b.x + w / 2, 336, b.sub, 150, { size: 15, anchor: 'middle', fill: C.muted });
  });
  key(o, 50, 420, A, 'one type of atom');
  key(o, 260, 420, B, 'a different type of atom');
  const cmp = [
    ['Composition', 'Compound: fixed', 'Mixture: can vary'],
    ['Properties', 'Compound: new, unlike its elements', 'Mixture: components keep their own'],
    ['Separation', 'Compound: chemical reaction only', 'Mixture: physical methods'],
  ];
  cmp.forEach((r, i) => {
    const y = 460 + i * 50;
    o.push(rect(40, y, 820, 42, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(56, y + 28, r[0], { size: 17, weight: 700, fill: C.tealDark }));
    o.push(t(230, y + 28, r[1], { size: 17 }));
    o.push(t(560, y + 28, r[2], { size: 17 }));
  });
  return done(o, 640, 'Elements, compounds and mixtures');
}
export const figures = [{
  name: '01-particle-diagrams', after: '## Reading particle diagrams', svg: fig(),
  alt: 'Four particle boxes. An element has atoms of one type only, either single atoms or identical molecules of the same atom. A compound has identical molecules, each containing different atoms joined. A mixture has two or more kinds of particle. Below, a compound has fixed composition, new properties and needs a chemical reaction to separate; a mixture has variable composition, components keep their own properties and can be separated by physical methods.',
  caption: 'Particle diagrams of an element, a compound and a mixture, with the key differences between a compound and a mixture.' }];
