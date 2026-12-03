// Acidic, basic and amphoteric oxides (0620 7.2).
import { C, t, rect, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-oxides';
function fig() {
  const o = [];
  const cards = [
    { h: 'Acidic oxide', el: 'non-metal', ex: 'SO₂, CO₂', re: 'bases / alkalis', eq: 'CO₂ + 2NaOH → Na₂CO₃ + H₂O', edge: C.rust, fill: '#f3d9c8' },
    { h: 'Basic oxide', el: 'metal', ex: 'CuO, CaO', re: 'acids', eq: 'CuO + H₂SO₄ → CuSO₄ + H₂O', edge: C.blue, fill: '#dfe9f6' },
    { h: 'Amphoteric oxide (Extended)', el: 'metal (exceptions)', ex: 'Al₂O₃, ZnO', re: 'acids and bases', eq: 'ZnO + 2HCl → ZnCl₂ + H₂O', edge: C.olive, fill: C.cream },
  ];
  cards.forEach((c, i) => {
    const x = 40 + i * 280;
    o.push(rect(x, 100, 260, 300, '#ffffff', c.edge, 3, 14));
    o.push(rect(x, 100, 260, 54, c.fill, c.edge, 3, 14));
    wtext(o, x + 130, 134, c.h, 240, { size: c.h.length > 20 ? 16 : 20, weight: 700, anchor: 'middle', fill: c.edge });
    o.push(t(x + 16, 186, 'Element', { size: 15, weight: 700, fill: C.muted })); o.push(t(x + 16, 210, c.el, { size: 18, weight: 700 }));
    o.push(t(x + 16, 246, 'Examples', { size: 15, weight: 700, fill: C.muted })); o.push(t(x + 16, 270, c.ex, { size: 20, weight: 700 }));
    o.push(t(x + 16, 306, 'Reacts with', { size: 15, weight: 700, fill: C.muted })); wtext(o, x + 16, 330, c.re, 230, { size: 17, weight: 700 });
    o.push(rect(x + 12, 350, 236, 40, c.fill, 'none', 0, 8));
    o.push(t(x + 130, 376, c.eq, { size: 14, anchor: 'middle' }));
  });
  o.push(t(450, 436, 'Testing an unknown oxide', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const rows = [['Reacts', 'No reaction', 'basic'], ['No reaction', 'Reacts', 'acidic'], ['Reacts', 'Reacts', 'amphoteric (Extended)']];
  o.push(t(60, 478, 'With dilute acid', { size: 16, weight: 700, fill: C.muted })); o.push(t(300, 478, 'With aqueous NaOH', { size: 16, weight: 700, fill: C.muted })); o.push(t(560, 478, 'Type of oxide', { size: 16, weight: 700, fill: C.muted }));
  rows.forEach((r, i) => {
    const y = 490 + i * 48;
    o.push(rect(40, y, 820, 42, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(60, y + 28, r[0], { size: 17 })); o.push(t(300, y + 28, r[1], { size: 17 })); o.push(t(560, y + 28, r[2], { size: 17, weight: 700 }));
  });
  return done(o, 650, 'Acidic, basic and amphoteric oxides');
}
export const figures = [{
  name: '01-oxide-types', after: '## Deciding the type of an unknown oxide', svg: fig(),
  alt: 'Three oxide types. Acidic oxides are non-metal oxides such as SO2 and CO2 that react with bases or alkalis, for example CO2 plus 2NaOH gives Na2CO3 plus H2O. Basic oxides are metal oxides such as CuO and CaO that react with acids, for example CuO plus H2SO4 gives CuSO4 plus H2O. Amphoteric oxides (Extended) such as Al2O3 and ZnO react with acids and with bases, for example ZnO plus 2HCl gives ZnCl2 plus H2O. A test: reacts with acid only means basic; with aqueous NaOH only means acidic; with both means amphoteric.',
  caption: 'Acidic, basic and amphoteric oxides, and how reactions with acid and aqueous NaOH identify an unknown oxide.' }];
