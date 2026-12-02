// Figure for AQA GCSE Chemistry 8462, Graphite: layers of hexagonal rings and what they explain.
import { C, t, tc, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-graphite';
const hex = (cx, cy, r) => { const p = [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 3) * i + Math.PI / 6; return `${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`; }); return `<polygon points="${p.join(' ')}" fill="#ffffff" stroke="${C.olive}" stroke-width="3" stroke-linejoin="round"/>`; };
function layer(o, cx, y) {
  const r = 26, w = Math.round(r * Math.sqrt(3));
  [-w, 0, w].forEach((dx) => o.push(hex(cx + dx, y, r)));
  [-w / 2, w / 2].forEach((dx) => o.push(hex(Math.round(cx + dx), y + Math.round(r * 1.5), r)));
}
function fig() {
  const o = []; const y0 = 100, h = 475;
  card(o, 50, y0, 340, h, 'Graphite (carbon, C)', C.cream, C.olive);
  layer(o, 220, 190); o.push(t(370, 210, '', {}));
  o.push(`<line x1="80" y1="290" x2="360" y2="290" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="6 6"/>`);
  o.push(tc(220, 314, 'no covalent bonds between layers', { size: 15, weight: 700, fill: C.rust }));
  layer(o, 220, 360);
  lines(o, 70, 466, ['Each carbon atom forms three covalent bonds in a layer of hexagonal rings.', 'One electron from each atom is delocalised.'], 300, { size: 15, lh: 1.35 });
  const rows = [
    ['Conducts electricity', 'Delocalised electrons are free to move and carry charge.', C.blue, '#dfe9f6'],
    ['Soft and slippery', 'Layers slide because there are no covalent bonds between them.', C.rust, '#f3d9c8'],
    ['Very high melting point', 'Many strong covalent bonds within the layers must be broken.', C.tealDark, C.tealLight],
  ];
  rows.forEach(([hd, tx, edge, fill], i) => {
    const y = y0 + i * 165; card(o, 420, y, 430, 145, hd, fill, edge);
    lines(o, 440, y + 66, [tx], 395, { size: 17, lh: 1.38 });
  });
  return finish(o, y0 + h, 'Graphite: structure explains properties', ['Graphite is a giant covalent structure. It is like metals in having delocalised electrons.']);
}
export const figures = [{
  name: '01-graphite-layers-properties', after: '## Structure of graphite', svg: fig(),
  alt: 'Left: two layers of hexagonal rings of carbon atoms with a dashed line between them marked no covalent bonds between layers. Each carbon atom forms three covalent bonds and one electron from each atom is delocalised. Right: three properties. Conducts electricity, because delocalised electrons are free to move and carry charge. Soft and slippery, because the layers slide as there are no covalent bonds between them. Very high melting point, because many strong covalent bonds within the layers must be broken.',
  caption: 'Graphite: layers of hexagonal rings with delocalised electrons explain its properties.' }];
