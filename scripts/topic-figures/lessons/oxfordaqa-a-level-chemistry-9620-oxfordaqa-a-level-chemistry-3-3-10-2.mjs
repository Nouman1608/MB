// Figure for OxfordAQA A-level Chemistry 9620 3.3.10.2: electrophilic substitution (nitration of benzene).
import { C, t, tc, finish, pnl, ring, bond, curly, rarrow, path, A, circ } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-10-2';
function fig() {
  const o = [];
  pnl(o, 110, 85, 'Electrophile: nitronium ion', 50, 800);
  o.push(tc(450, 178, 'HNO₃ + 2H₂SO₄ → NO₂^+^ + H₃O^+^ + 2HSO₄^−^', { size: 19, weight: 700 }));
  pnl(o, 210, 345, 'Nitration of benzene (conc. HNO₃ / conc. H₂SO₄)', 50, 800);
  const cy = 405;
  // benzene
  ring(o, 130, cy, 55);
  o.push(tc(300, 340, 'NO₂^+^', { size: 24, weight: 700 }));
  o.push(curly(150, cy - 24, 190, 320, 268, 340));
  o.push(tc(130, cy + 90, 'benzene', { size: 15, fill: C.muted }));
  rarrow(o, 330, 400, cy);
  // intermediate
  const v = ring(o, 490, cy, 55, { circle: false });
  o.push(path('M458.8,' + (cy + 18) + ' A36,36 0 1 1 521.2,' + (cy + 18), { w: 3.5 }));
  o.push(tc(490, cy + 7, '+', { size: 26, weight: 700 }));
  o.push(bond(490, cy + 55, 458, cy + 100, { gap2: 14 })); A(o, 452, cy + 106, 'H', { fill: '#ffffff', r: 13, size: 19 });
  o.push(bond(490, cy + 55, 522, cy + 100, { gap2: 20 })); o.push(tc(536, cy + 112, 'NO₂', { size: 19, weight: 700 }));
  o.push(curly(472, cy + 80, 436, cy + 50, 468, cy + 22));
  o.push(tc(490, cy - 82, 'intermediate', { size: 15, fill: C.muted }));
  rarrow(o, 565, 625, cy);
  // product
  ring(o, 700, cy, 55);
  o.push(bond(700, cy + 55, 700, cy + 95, { gap2: 14 })); o.push(tc(700, cy + 120, 'NO₂', { size: 19, weight: 700 }));
  o.push(tc(790, cy + 8, '+', { size: 24, weight: 700 })); o.push(tc(825, cy + 8, 'H^+^', { size: 24, weight: 700 }));
  o.push(tc(700, cy - 82, 'nitrobenzene', { size: 15, fill: C.muted }));
  return finish(o, 570, 'Electrophilic substitution in benzene', ['The first arrow goes from the delocalised ring to the electrophile. The intermediate keeps a horseshoe over five carbons with +, and the carbon bearing the new group still holds its H. The second arrow, from the C–H bond, returns the pair to the ring, H^+^ is lost and the six delocalised electrons are restored.']);
}
export const figures = [{ name: '01-nitration-mechanism', after: '## One mechanism, four electrophiles', svg: fig(),
  alt: 'Nitration of benzene. The electrophile NO2+ forms from HNO3 and 2H2SO4 along with H3O+ and 2HSO4-. An arrow from the delocalised ring to the nitrogen of NO2+ gives an intermediate with a horseshoe over five carbons carrying a positive charge, and the sp3 carbon bearing both H and NO2. An arrow from the C-H bond back into the ring then releases H+ and gives nitrobenzene, with the delocalised ring restored.',
  caption: 'Benzene is nitrated by electrophilic substitution: attack by NO₂⁺, a positively charged intermediate, then loss of H⁺ restores the ring.' }];
