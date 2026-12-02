// Figure for AQA GCSE Chemistry 8462, Synthetic and naturally occurring polymers: addition polymerisation of ethene.
import { C, t, tc, circ, line, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-synthetic-and-naturally-occurring-polymers';
const atomC = (o, x, y) => { o.push(circ(x, y, 17, '#ffffff', C.ink, 3)); o.push(tc(x, y + 6, 'C', { size: 17, weight: 700 })); };
const atomH = (o, x, y) => { o.push(circ(x, y, 14, '#dfe9f6', C.blue, 2.5)); o.push(tc(x, y + 6, 'H', { size: 15, weight: 700, fill: C.blue })); };
function fig() {
  const o = []; const y0 = 100, h = 330;
  card(o, 50, y0, 800, h, 'Addition polymerisation of ethene', C.tealLight, C.tealDark);
  const cy = 270;
  // monomer: C=C with four H
  const m1 = 130, m2 = 210;
  o.push(line(m1, cy - 5, m2, cy - 5, C.ink, 4)); o.push(line(m1, cy + 5, m2, cy + 5, C.ink, 4));
  [m1, m2].forEach((x) => { o.push(line(x, cy - 55, x, cy, C.ink, 4)); o.push(line(x, cy, x, cy + 55, C.ink, 4)); atomH(o, x, cy - 60); atomH(o, x, cy + 60); });
  atomC(o, m1, cy); atomC(o, m2, cy);
  o.push(tc(170, cy + 120, 'Monomer: ethene, C=C', { size: 16, weight: 700 }));
  // arrow
  o.push(arrow(260, cy, 390, cy, { w: 4 })); o.push(tc(325, cy - 16, 'n molecules', { size: 15 }));
  // polymer repeat unit in brackets
  const p1 = 500, p2 = 580;
  o.push(line(430, cy, 650, cy, C.ink, 4));
  [p1, p2].forEach((x) => { o.push(line(x, cy - 55, x, cy + 55, C.ink, 4)); atomH(o, x, cy - 60); atomH(o, x, cy + 60); });
  atomC(o, p1, cy); atomC(o, p2, cy);
  o.push(`<path d="M${p1 - 40},${cy - 100} L${p1 - 60},${cy - 100} L${p1 - 60},${cy + 100} L${p1 - 40},${cy + 100}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
  o.push(`<path d="M${p2 + 40},${cy - 100} L${p2 + 60},${cy - 100} L${p2 + 60},${cy + 100} L${p2 + 40},${cy + 100}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
  o.push(t(p2 + 68, cy + 118, 'n', { size: 26, weight: 700, fill: C.rust, italic: true }));
  o.push(tc(540, cy + 150, 'Polymer: poly(ethene), repeating unit in brackets', { size: 16, weight: 700 }));
  lines(o, 50, y0 + h + 40, ['The double bond opens and each monomer links to the next. No other molecule is formed, so the repeating unit has the same atoms as the monomer. The polymer has no C=C bond left.'], 800, { size: 17, lh: 1.4 });
  return finish(o, y0 + h + 110, 'From monomer to polymer', ['Equation: n CH₂=CH₂ → ( –CH₂–CH₂– )ₙ']);
}
export const figures = [{
  name: '01-addition-polymerisation', after: '## 4.7.3.1 Addition polymerisation', svg: fig(),
  alt: 'Diagram of addition polymerisation. Left: the monomer ethene, two carbon atoms joined by a double bond, each with two hydrogen atoms. An arrow labelled n molecules leads to the polymer poly(ethene): the repeating unit, two carbon atoms joined by a single bond, each with two hydrogen atoms, in square brackets with bonds passing through the brackets and n after the second bracket. The double bond opens and each monomer links to the next. No other molecule is formed, so the repeating unit has the same atoms as the monomer. The equation is n CH2=CH2 gives (–CH2–CH2–)n.',
  caption: 'Addition polymerisation: the C=C opens, the repeating unit has the same atoms as the monomer.' }];
