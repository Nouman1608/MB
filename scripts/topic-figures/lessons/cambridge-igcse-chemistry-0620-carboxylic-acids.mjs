// Displayed formulae of ethanoic acid and ethyl ethanoate (0620 11.7).
import { C, t, rect, panel, atom, bond, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-carboxylic-acids';
function fig() {
  const o = [];
  const sp = 66, v = 60;
  // ---- ethanoic acid ----
  o.push(panel(40, 100, 820, 250));
  o.push(t(60, 136, 'Ethanoic acid, CH₃COOH', { size: 21, weight: 700, fill: C.tealDark }));
  let x1 = 150, cy = 255;
  o.push(rect(x1 + sp - 30, cy - v - 24, sp * 2 + 60, v + 24 + 36, '#fbe9dc', 'none', 0, 14));   // –COOH highlight
  // chain: H–C1–C2(=O)–O–H
  const c1 = x1, c2 = x1 + sp, ox = x1 + 2 * sp, hx = x1 + 3 * sp;
  bond(o, c1, cy, c1, cy - v); bond(o, c1, cy, c1, cy + v); bond(o, c1, cy, c1 - sp, cy);
  bond(o, c1, cy, c2, cy); bond(o, c2, cy, c2, cy - v, { n: 2 }); bond(o, c2, cy, ox, cy); bond(o, ox, cy, hx, cy);
  [[c1, cy - v], [c1, cy + v], [c1 - sp, cy], [hx, cy]].forEach(([x, y]) => atom(o, x, y, 'H', { size: 22, halo: 'rgba(255,255,255,0)' }));
  atom(o, c1, cy, 'C', { size: 26, halo: 'rgba(255,255,255,0)' }); atom(o, c2, cy, 'C', { size: 26, halo: 'rgba(255,255,255,0)' });
  atom(o, c2, cy - v, 'O', { size: 26, fill: C.rust, halo: '#fbe9dc' }); atom(o, ox, cy, 'O', { size: 26, fill: C.rust, halo: '#fbe9dc' });
  o.push(t(c2 + sp, cy + v + 6, '–COOH', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  wtext(o, 440, 205, 'Functional group –COOH (carboxyl): a C=O and an O–H on the same carbon.', 380, { size: 18 });
  wtext(o, 440, 270, 'Its salts are ethanoates, containing the ion CH₃COO⁻.', 380, { size: 18 });
  // ---- ethyl ethanoate ----
  o.push(panel(40, 370, 820, 250));
  o.push(t(60, 406, 'Ethyl ethanoate, CH₃COOCH₂CH₃', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(t(840, 406, 'Extended', { size: 16, weight: 700, anchor: 'end', fill: C.olive }));
  x1 = 150; cy = 525;
  const d1 = x1, d2 = x1 + sp, dO = x1 + 2 * sp, d3 = x1 + 3 * sp, d4 = x1 + 4 * sp;
  o.push(rect(d2 - 30, cy - v - 24, sp + 60, v + 24 + 36, '#fbe9dc', 'none', 0, 14));  // –COO– highlight
  bond(o, d1, cy, d1, cy - v); bond(o, d1, cy, d1, cy + v); bond(o, d1, cy, d1 - sp, cy);
  bond(o, d1, cy, d2, cy); bond(o, d2, cy, d2, cy - v, { n: 2 }); bond(o, d2, cy, dO, cy); bond(o, dO, cy, d3, cy);
  bond(o, d3, cy, d3, cy - v); bond(o, d3, cy, d3, cy + v); bond(o, d3, cy, d4, cy);
  bond(o, d4, cy, d4, cy - v); bond(o, d4, cy, d4, cy + v); bond(o, d4, cy, d4 + sp, cy);
  [[d1, cy - v], [d1, cy + v], [d1 - sp, cy], [d3, cy - v], [d3, cy + v], [d4, cy - v], [d4, cy + v], [d4 + sp, cy]].forEach(([x, y]) => atom(o, x, y, 'H', { size: 22 }));
  [d1, d2, d3, d4].forEach((x) => atom(o, x, cy, 'C', { size: 26, halo: 'rgba(255,255,255,0)' }));
  atom(o, d2, cy - v, 'O', { size: 26, fill: C.rust, halo: '#fbe9dc' }); atom(o, dO, cy, 'O', { size: 26, fill: C.rust, halo: '#fbe9dc' });
  o.push(t(d2 + sp / 2, cy + v + 6, '–COO–', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  wtext(o, 520, 470, 'carboxylic acid + alcohol → ester + water (acid catalyst)', 320, { size: 18, weight: 700 });
  wtext(o, 520, 530, 'Name = alcohol part (-yl) + acid part (-oate): ethanol + ethanoic acid gives ethyl ethanoate.', 320, { size: 17 });
  return done(o, 650, 'Displayed formulae of a carboxylic acid and an ester');
}
export const figures = [{
  name: '01-ethanoic-acid-and-ester', after: '## The –COOH group', svg: fig(),
  alt: 'Displayed formula of ethanoic acid, CH3COOH, with the carboxyl group –COOH highlighted: a C=O double bond and an O–H on the same carbon. Below, the displayed formula of ethyl ethanoate (Extended), CH3COOCH2CH3, with the ester linkage –COO– highlighted. Carboxylic acid plus alcohol gives ester plus water with an acid catalyst.',
  caption: 'Ethanoic acid contains –COOH; ethyl ethanoate (Extended) contains the ester linkage –COO–.' }];
