// Figure for Edexcel IGCSE Chemistry 4CH1, Covalent bonding: diamond, graphite and C60.
import { C, t, rect, line, circ, wrap, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-covalent-bonding';
const hex = (cx, cy, r) => { const p = [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 3) * i; return `${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`; }); return `<polygon points="${p.join(' ')}" fill="none" stroke="${C.tealDark}" stroke-width="3" stroke-linejoin="round"/>`; };
function fig() {
  const o = []; const cw = 253, gap = 20, y0 = 100;
  const cards = [
    ['Diamond', ['Each C forms 4 bonds', 'Rigid 3-D network', 'Very hard; very high melting point', 'No free electrons, so an insulator']],
    ['Graphite', ['Each C forms 3 bonds', 'Layers of hexagons', 'Weak forces between layers: soft, slippery', 'One delocalised electron per C: conducts along the layers', 'Very high melting point']],
    ['C60 fullerene', ['Separate ball-shaped molecules', 'Weak intermolecular forces: soft, lower melting point', 'Poor conductor']],
  ];
  const wr = cards.map(([, ls]) => ls.map((l) => wrap(l, 16, cw - 14)));
  const h = 170 + Math.max(...wr.map((w) => w.reduce((a, l) => a + l.length, 0))) * 22 + 20;
  cards.forEach(([head], i) => {
    const x = 50 + i * (cw + gap), cx = x + cw / 2;
    o.push(rect(x, y0, cw, h, [C.tealLight, C.cream, '#dfe9f6'][i], [C.tealDark, C.olive, C.blue][i], 3, 14));
    o.push(t(cx, y0 + 34, head, { size: 21, weight: 700, anchor: 'middle', fill: [C.tealDark, C.olive, C.blue][i] }));
    if (i === 0) {
      [[-48, -34], [48, -34], [-48, 34], [48, 34]].forEach(([dx, dy]) => { o.push(line(cx, y0 + 105, cx + dx, y0 + 105 + dy, C.ink, 3)); o.push(circ(cx + dx, y0 + 105 + dy, 13, '#ffffff', C.ink, 2.5)); });
      o.push(circ(cx, y0 + 105, 15, C.mustard, C.ink, 2.5));
    } else if (i === 1) {
      o.push(hex(cx - 24, y0 + 78, 24)); o.push(hex(cx + 24, y0 + 78, 24));
      o.push(hex(cx - 24, y0 + 134, 24)); o.push(hex(cx + 24, y0 + 134, 24));
      o.push(`<line x1="${cx - 70}" y1="${y0 + 106}" x2="${cx + 70}" y2="${y0 + 106}" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="6 6"/>`);
    } else {
      o.push(circ(cx, y0 + 105, 50, '#ffffff', C.blue, 3.5));
      o.push(`<ellipse cx="${cx}" cy="${y0 + 105}" rx="50" ry="18" fill="none" stroke="${C.blue}" stroke-width="2.5"/>`);
      o.push(`<ellipse cx="${cx}" cy="${y0 + 105}" rx="18" ry="50" fill="none" stroke="${C.blue}" stroke-width="2.5"/>`);
    }
    let y = y0 + 188;
    wr[i].forEach((ls) => ls.forEach((l, j) => { o.push(t(x + 20, y, (j === 0 ? '• ' : '   ') + l, { size: 16 })); y += 22; }));
  });
  return finish(o, y0 + h, 'Carbon allotropes', ['The weak forces between graphite layers are not bonds, and C60 is not a giant covalent structure.']);
}
export const figures = [{
  name: '01-carbon-allotropes', after: '## Diamond, graphite and C60 fullerene (1.50)', svg: fig(),
  alt: 'Three cards compare forms of carbon. Diamond: each carbon forms 4 bonds in a rigid 3-D network, so it is very hard with a very high melting point, and with no free electrons it is an insulator. Graphite: each carbon forms 3 bonds in layers of hexagons with weak forces between the layers, so it is soft and slippery; one delocalised electron per carbon lets it conduct along the layers, and it has a very high melting point. C60 fullerene: separate ball-shaped molecules with weak intermolecular forces, so it is soft with a lower melting point and is a poor conductor.',
  caption: 'Diamond, graphite and C60 differ in structure, so they differ in properties.' }];
