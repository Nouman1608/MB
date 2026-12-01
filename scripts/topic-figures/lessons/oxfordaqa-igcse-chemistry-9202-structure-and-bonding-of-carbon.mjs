// Figure for OxfordAQA IGCSE Chemistry 9202, Structure and bonding of carbon: diamond and graphite.
import { C, t, tc, rect, line, circ, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-structure-and-bonding-of-carbon';
const hex = (cx, cy, r, col) => { const p = [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 3) * i + Math.PI / 6; return `${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`; }); return `<polygon points="${p.join(' ')}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`; };
function fig() {
  const o = []; const y0 = 100, h = 470, w = 390;
  card(o, 50, y0, w, h, 'Diamond', C.tealLight, C.tealDark);
  card(o, 460, y0, w, h, 'Graphite', C.cream, C.olive);
  const cx1 = 50 + w / 2, cy = y0 + 110;
  [[-52, -38], [52, -38], [-52, 38], [52, 38]].forEach(([dx, dy]) => { o.push(line(cx1, cy, cx1 + dx, cy + dy, C.ink, 3)); o.push(circ(cx1 + dx, cy + dy, 13, '#ffffff', C.ink, 2.5)); });
  o.push(circ(cx1, cy, 15, C.mustard, C.ink, 2.5));
  const cx2 = 460 + w / 2;
  o.push(hex(cx2 - 28, cy - 38, 28, C.olive)); o.push(hex(cx2 + 28, cy - 38, 28, C.olive));
  o.push(`<line x1="${cx2 - 90}" y1="${cy + 2}" x2="${cx2 + 90}" y2="${cy + 2}" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="6 6"/>`);
  o.push(tc(cx2 + 104, cy + 6, 'weak', { size: 13, fill: C.rust }));
  o.push(hex(cx2 - 28, cy + 44, 28, C.olive)); o.push(hex(cx2 + 28, cy + 44, 28, C.olive));
  lines(o, 70, y0 + 200, ['• 4 bonds per atom', '• 3D giant lattice', '• No delocalised electrons', '• Very hard', '• Does not conduct electricity', '• Very high melting point', '• Used in cutting tools and drill tips'], w - 40, { size: 16, lh: 1.5 });
  lines(o, 480, y0 + 200, ['• 3 bonds per atom, in flat layers of hexagons', '• Weak forces between layers, no covalent bonds', '• One delocalised electron per atom', '• Soft and slippery', '• Conducts electricity and heat', '• Very high melting point', '• Used in pencils, lubricant and electrodes'], w - 40, { size: 16, lh: 1.5 });
  return finish(o, y0 + h, 'Diamond and graphite', ['Link structure to property: weak forces between layers means the layers slide, so graphite is soft; delocalised electrons carry charge, so graphite conducts.']);
}
export const figures = [{
  name: '01-diamond-graphite', after: '## The three forms side by side', svg: fig(),
  alt: 'Two cards compare diamond and graphite. Diamond: each carbon atom bonded to 4 others in a 3D giant lattice, with no delocalised electrons; it is very hard, does not conduct electricity, has a very high melting point and is used in cutting tools and drill tips. Graphite: each carbon atom bonded to 3 others in flat layers of hexagons, with weak forces and no covalent bonds between layers and one delocalised electron per atom; it is soft and slippery, conducts electricity and heat, has a very high melting point and is used in pencils, lubricant and electrodes.',
  caption: 'Diamond has four bonds per atom in a 3D lattice; graphite has three bonds per atom in layers.' }];
