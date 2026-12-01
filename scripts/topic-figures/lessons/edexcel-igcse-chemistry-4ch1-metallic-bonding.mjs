// Figure for Edexcel IGCSE Chemistry 4CH1, Metallic bonding: the 2-D lattice diagram.
import { C, t, panel, circ, line, box, svg, wrap } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-metallic-bonding';
function fig() {
  const o = [];
  o.push(panel(50, 100, 470, 420, '#ffffff', C.panelEdge));
  o.push(t(285, 136, 'Sodium: 12 ions, 12 delocalised electrons', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const xs = [115, 215, 315, 415], ys = [200, 300, 400];
  ys.forEach((y) => xs.forEach((x) => { o.push(circ(x, y, 30, C.tealLight, C.tealDark, 3)); o.push(t(x, y + 8, '+', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark })); }));
  const e = [];
  ys.forEach((y) => [165, 265, 365].forEach((x) => e.push([x, y])));
  e.push([115, 250], [315, 250], [215, 350]);
  e.forEach(([x, y]) => { o.push(circ(x, y, 9, '#fbe7da', C.rust, 2.5)); });
  o.push(t(285, 462, 'positive ion (1+)', { size: 16, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(circ(120, 495, 8, '#fbe7da', C.rust, 2.5)); o.push(t(138, 501, 'delocalised electron, between the ions', { size: 16, fill: C.rust, weight: 700 }));
  const items = [
    ['Conducts electricity', 'Delocalised electrons move through the structure and carry charge.'],
    ['Malleable', 'Layers of ions slide; the electrons keep attracting the ions, so the bonding is not broken.'],
    ['High melting point', 'Many strong attractions between ions and electrons need a lot of energy to overcome.'],
  ];
  let y = 100; const pal = [[C.cream, C.olive], ['#dfe9f6', C.blue], ['#f3d9c8', C.rust]];
  items.forEach(([h, s], i) => {
    const ls = wrap(s, 16, 300); const hh = 50 + ls.length * 22 + 8;
    box(o, 545, y, 305, hh, [], { fill: pal[i][0], edge: pal[i][1] });
    o.push(t(561, y + 32, h, { size: 18, weight: 700, fill: pal[i][1] }));
    ls.forEach((l, j) => o.push(t(561, y + 58 + j * 22, l, { size: 16 })));
    y += hh + 16;
  });
  return svg(900, 560, 'A metallic lattice', o.join('\n'));
}
export const figures = [{
  name: '01-metallic-lattice', after: '## Drawing the 2-D diagram (1.52C)', svg: fig(),
  alt: 'A 2-D diagram of a metallic lattice: twelve equal circles in regular rows, each marked plus for a positive sodium ion, with twelve small circles for delocalised electrons between the ions. Beside it, properties: the metal conducts electricity because delocalised electrons move and carry charge; it is malleable because layers of ions slide while the electrons keep attracting the ions; it has a high melting point because many strong attractions between ions and electrons need a lot of energy to overcome.',
  caption: 'Positive ions in regular rows with delocalised electrons between them.' }];
