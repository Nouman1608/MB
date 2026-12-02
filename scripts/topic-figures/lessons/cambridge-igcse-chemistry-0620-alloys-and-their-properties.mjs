// Pure metal and alloy particle diagrams (0620 9.3).
import { C, t, rect, panel, circ, arrow, wtext, key, rng, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-alloys-and-their-properties';
function grid(o, x0, y0, big, jit) {
  const r = rng(7); const sp = 66;
  for (let row = 0; row < 4; row++) for (let col = 0; col < 5; col++) {
    const isBig = big.some(([c, rr]) => c === col && rr === row);
    const dy = jit ? (r() - 0.5) * 10 : 0;
    const x = x0 + col * sp, y = y0 + row * sp + dy;
    o.push(circ(x, y, isBig ? 28 : 20, isBig ? C.mustard : C.teal, C.ink, 2.5));
  }
}
function fig() {
  const o = [];
  o.push(panel(40, 100, 400, 520)); o.push(panel(460, 100, 400, 520));
  o.push(t(240, 136, 'Pure metal', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(660, 136, 'Alloy', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  grid(o, 106, 220, [], false);
  grid(o, 526, 220, [[1, 0], [3, 1], [0, 2], [2, 3]], true);
  // sliding arrow on pure metal top layer
  o.push(`<line x1="86" y1="172" x2="394" y2="172" stroke="${C.ink}" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(t(240, 160, 'layers can slide over each other', { size: 16, anchor: 'middle', fill: C.muted }));
  wtext(o, 70, 490, 'All atoms the same size, in regular layers: an element with fixed composition; lower hardness and strength.', 340, { size: 16 });
  wtext(o, 490, 490, 'A mixture of a metal with other elements: composition can vary; higher hardness and strength.', 340, { size: 16 });
  key(o, 70, 660, C.teal, 'atoms of the metal');
  key(o, 300, 660, C.mustard, 'atoms of a different size');
  wtext(o, 490, 556, 'Extended: the different-sized atoms disrupt the layers, so they can no longer slide over each other.', 340, { size: 16, fill: C.olive, weight: 700 });
  return done(o, 690, 'Why alloys are harder than pure metals');
}
export const figures = [{
  name: '01-pure-metal-and-alloy', after: '## Why alloys are harder (Supplement outcome 5)', svg: fig(),
  alt: 'Two particle diagrams. A pure metal has atoms all the same size in regular layers that can slide over each other. An alloy has some atoms of a different size mixed in, which disrupt the layers so they can no longer slide over each other (Extended). Alloys can be harder and stronger than the pure metal.',
  caption: 'Atoms of a different size in an alloy disrupt the layers, so alloys can be harder and stronger than the pure metal.' }];
