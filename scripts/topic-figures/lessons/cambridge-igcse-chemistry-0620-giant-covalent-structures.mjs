// Diamond and graphite: structure, property and use chains (0620 2.6).
import { C, t, rect, circ, line, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-giant-covalent-structures';
const at = (o, x, y, r = 14) => { o.push(circ(x, y, r, C.teal, C.ink, 2.5)); o.push(t(x, y + 6, 'C', { size: 16, weight: 700, anchor: 'middle' })); };
function chain(o, x, y, items) {
  let yy = y;
  items.forEach(([s, bold], i) => {
    yy = wtext(o, x, yy, i ? '→ ' + s : s, 345, { size: 16, weight: bold ? 700 : 400, fill: bold ? C.tealDark : C.ink }) + 8;
  });
}
function fig() {
  const o = [];
  o.push(rect(40, 100, 400, 600, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(rect(460, 100, 400, 600, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(240, 136, 'Diamond', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(660, 136, 'Graphite', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  // diamond: one carbon bonded to four, each with outward bonds
  const cx = 240, cy = 250;
  const nb = [[-80, -60], [80, -60], [-80, 60], [80, 60]];
  nb.forEach(([dx, dy]) => {
    o.push(line(cx, cy, cx + dx, cy + dy, C.ink, 3.5));
    const sx = Math.sign(dx), sy = Math.sign(dy);
    o.push(line(cx + dx, cy + dy, cx + dx + sx * 40, cy + dy, C.ink, 3));
    o.push(line(cx + dx, cy + dy, cx + dx, cy + dy + sy * 40, C.ink, 3));
    o.push(line(cx + dx, cy + dy, cx + dx + sx * 30, cy + dy + sy * 30, C.ink, 3));
  });
  nb.forEach(([dx, dy]) => at(o, cx + dx, cy + dy));
  at(o, cx, cy, 16);
  wtext(o, 240, 392, 'each carbon bonded to 4 others in a rigid 3-D network', 340, { size: 15, anchor: 'middle', fill: C.muted });
  // graphite side view: three layers
  [0, 1, 2].forEach((li) => {
    const y = 200 + li * 56;
    for (let i = 0; i < 6; i++) {
      const x = 540 + i * 56;
      if (i) o.push(line(x - 56 + 14, y, x - 14, y, C.ink, 3));
      at(o, x, y);
    }
  });
  [0, 1].forEach((li) => [568, 680, 792].forEach((x) => o.push(`<line x1="${x}" y1="${216 + li * 56}" x2="${x}" y2="${240 + li * 56}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="4 4"/>`)));
  wtext(o, 660, 392, 'layers of carbon atoms, shown edge-on; dashed lines mark the weak forces between layers', 340, { size: 15, anchor: 'middle', fill: C.muted });
  // chains
  chain(o, 64, 476, [['4 covalent bonds per C, tetrahedral', true], ['very hard; very high melting point'], ['all outer electrons in bonds: no delocalised electrons, does not conduct'], ['use: cutting tools (because hard)']]);
  chain(o, 484, 476, [['3 covalent bonds per C, hexagonal layers', true], ['weak forces between layers: layers slide, soft and slippery; use: lubricant'], ['4th electron delocalised: conducts; use: electrode']]);
  return done(o, 730, 'Diamond and graphite');
}
export const figures = [{
  name: '01-diamond-and-graphite', after: '## Graphite', svg: fig(),
  alt: 'Diamond: each carbon is bonded to four others in a rigid three-dimensional network, so it is very hard with a very high melting point; all outer electrons are in bonds so there are no delocalised electrons and it does not conduct; used for cutting tools. Graphite: each carbon has three covalent bonds in hexagonal layers with weak forces between layers, so the layers slide and it is soft and slippery, used as a lubricant; the fourth electron is delocalised so it conducts, used as an electrode.',
  caption: 'Structure, then property, then use: diamond is hard because of its 3-D network; graphite slides and conducts because of its layers and delocalised electrons.' }];
