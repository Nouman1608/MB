// Figure for OxfordAQA A-level Chemistry 9620 3.3.13.1: the three forms of glycine as OH- is added.
import { C, t, tc, finish, pnl, node, rarrow } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-13-1';
function fig() {
  const o = [];
  const y = 130, h = 120, w = 220;
  node(o, 50, y, w, h, ['Excess acid', '^+^H₃N–CH₂–COOH', 'charge +1'], { size: 16, fill: '#f6dccf', edge: C.rust });
  node(o, 340, y, w, h, ['Zwitterion', '^+^H₃N–CH₂–COO^−^', 'charge 0'], { size: 16, fill: C.cream, edge: C.olive });
  node(o, 630, y, w, h, ['Excess alkali', 'H₂N–CH₂–COO^−^', 'charge −1'], { size: 16, fill: '#d6e8e4', edge: C.tealDark });
  rarrow(o, 276, 334, y + h / 2, ['+ OH^−^']);
  rarrow(o, 566, 624, y + h / 2, ['+ OH^−^']);
  o.push(tc(305, y + h / 2 + 24, 'first', { size: 14, fill: C.muted })); o.push(tc(595, y + h / 2 + 24, 'second', { size: 14, fill: C.muted }));
  pnl(o, 290, 140, 'What each OH^−^ removes', 50, 800);
  o.push(t(75, 352, 'First OH^−^: takes H^+^ from –COOH, the more acidic group (+1 → 0).', { size: 16 }));
  o.push(t(75, 380, 'Second OH^−^: takes H^+^ from –NH₃^+^ (0 → −1).', { size: 16 }));
  o.push(t(75, 408, 'One mole of the cation needs 2 mol OH^−^ to reach the anion.', { size: 16 }));
  return finish(o, 460, 'Glycine in acid, as a zwitterion and in alkali', ['Adding acid to the anion reverses the steps: –NH₂ is protonated first, then –COO^−^.']);
}
export const figures = [{ name: '01-glycine-three-forms', after: '## Reacting quantities', svg: fig(),
  alt: 'Glycine as the cation H3N+-CH2-COOH with charge plus 1 in excess acid, the zwitterion H3N+-CH2-COO- with charge 0, and the anion H2N-CH2-COO- with charge minus 1 in excess alkali. A first hydroxide ion removes H+ from the COOH group and a second removes H+ from the NH3+ group. One mole of cation needs 2 mol of hydroxide ions to reach the anion.',
  caption: 'Glycine changes from +1 to 0 to −1 as two OH⁻ ions remove H⁺ from –COOH and then from –NH₃⁺.' }];
