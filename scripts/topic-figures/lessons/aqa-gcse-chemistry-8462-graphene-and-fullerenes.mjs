// Figure for AQA GCSE Chemistry 8462, Graphene and fullerenes: the forms of carbon side by side.
import { C, t, tc, rect, circ, line, wrap, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-graphene-and-fullerenes';
const hex = (cx, cy, r, col = C.tealDark) => { const p = [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 3) * i + Math.PI / 6; return `${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`; }); return `<polygon points="${p.join(' ')}" fill="#ffffff" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>`; };
const para = (x, y, w, h, col = C.tealDark) => `<path d="M${x},${y + h} L${x + 14},${y} L${x + w + 14},${y} L${x + w},${y + h} Z" fill="#ffffff" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>`;
const icons = {
  graphene: (cx, cy, o) => { [[-12, -11], [12, -11], [-24, 10], [0, 10], [24, 10]].forEach(([dx, dy]) => o.push(hex(cx + dx, cy + dy, 14))); },
  c60: (cx, cy, o) => { o.push(circ(cx, cy, 30, '#ffffff', C.tealDark, 3)); o.push(`<ellipse cx="${cx}" cy="${cy}" rx="30" ry="10" fill="none" stroke="${C.tealDark}" stroke-width="2" stroke-dasharray="5 4"/>`); o.push(hex(cx, cy - 10, 9)); o.push(hex(cx - 12, cy + 12, 8)); o.push(hex(cx + 12, cy + 12, 8)); },
  tube: (cx, cy, o) => { o.push(`<path d="M${cx - 22},${cy - 26} L${cx - 22},${cy + 26} A22,8 0 0 0 ${cx + 22},${cy + 26} L${cx + 22},${cy - 26}" fill="#ffffff" stroke="${C.tealDark}" stroke-width="3"/>`); o.push(`<ellipse cx="${cx}" cy="${cy - 26}" rx="22" ry="8" fill="#ffffff" stroke="${C.tealDark}" stroke-width="3"/>`); },
  graphite: (cx, cy, o) => { [-22, 0, 22].forEach((dy) => o.push(para(cx - 34, cy + dy - 6, 52, 12))); },
  diamond: (cx, cy, o) => { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { o.push(line(cx, cy, cx + sx * 26, cy + sy * 24, C.ink, 3)); }); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => o.push(circ(cx + sx * 26, cy + sy * 24, 8, '#ffffff', C.ink, 2.5))); o.push(circ(cx, cy, 9, C.mustard, C.ink, 2.5)); },
};
function fig() {
  const o = []; const x0 = 50, y0 = 104, rh = 84, w = 800;
  const cols = [x0, x0 + 150, x0 + 640];
  o.push(rect(x0, y0, w, 40, C.tealDark, C.tealDark, 2, 8));
  o.push(t(cols[1] + 10, y0 + 27, 'Form', { size: 17, weight: 700, fill: '#ffffff' }));
  o.push(t(cols[1] + 180, y0 + 27, 'Structure', { size: 17, weight: 700, fill: '#ffffff' }));
  o.push(t(cols[2] + 10, y0 + 27, 'Bonds per atom', { size: 17, weight: 700, fill: '#ffffff' }));
  const rows = [
    ['graphene', 'Graphene', 'One layer of hexagonal rings (a single layer of graphite)', '3'],
    ['c60', 'C₆₀ fullerene', 'Hollow sphere of 60 carbon atoms: a molecule', '3'],
    ['tube', 'Carbon nanotube', 'Hollow cylinder with a very high length to diameter ratio', '3'],
    ['graphite', 'Graphite', 'Layers of hexagonal rings', '3'],
    ['diamond', 'Diamond', '3D network', '4'],
  ];
  rows.forEach(([ic, form, st, b], i) => {
    const y = y0 + 48 + i * (rh + 6);
    o.push(rect(x0, y, w, rh, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    icons[ic](x0 + 70, y + rh / 2, o);
    o.push(t(cols[1] + 10, y + rh / 2 + 6, form, { size: 18, weight: 700, fill: C.tealDark }));
    wrap(st, 17, 330).forEach((s, k, a) => o.push(t(cols[1] + 180, y + rh / 2 + 6 - ((a.length - 1) * 11) + k * 23, s, { size: 17 })));
    o.push(t(cols[2] + 10, y + rh / 2 + 7, b, { size: 22, weight: 700 }));
  });
  return finish(o, y0 + 48 + 5 * (rh + 6), 'Forms of carbon', ['The icons are simplified sketches, not accurate structures. Graphene, graphite and fullerenes have three bonds per carbon atom; diamond has four.']);
}
export const figures = [{
  name: '01-forms-of-carbon', after: '## Comparing the forms of carbon', svg: fig(),
  alt: 'Table of forms of carbon with a simple sketch for each. Graphene: one layer of hexagonal rings, three bonds per carbon atom. C60 fullerene: a hollow sphere of 60 carbon atoms, a molecule, three bonds per atom. Carbon nanotube: a hollow cylinder with a very high length to diameter ratio, three bonds per atom. Graphite: layers of hexagonal rings, three bonds per atom. Diamond: a 3D network, four bonds per atom.',
  caption: 'Graphene, fullerenes and graphite have three bonds per carbon atom; diamond has four.' }];
