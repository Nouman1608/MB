// Figure for Cambridge A Level Chemistry 9701 (AS), Ionic bonding: isoelectronic ion size and MgO against NaCl (notes).
import { C, t, tc, bx, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-ionic-bonding';
function fig() {
  const o = [];
  const ions = [['O²⁻', 8, 62], ['F⁻', 9, 52], ['Na⁺', 11, 42], ['Mg²⁺', 12, 35]];
  ions.forEach(([n, p, r], i) => {
    const cx = 160 + i * 190;
    o.push(`<circle cx="${cx}" cy="190" r="${r}" fill="${i < 2 ? '#f6dccc' : '#d9e4f3'}" stroke="${i < 2 ? C.rust : C.blue}" stroke-width="3"/>`);
    o.push(tc(cx, 197, n, { size: 21, weight: 700 }));
    o.push(tc(cx, 288, p + ' protons', { size: 16 }));
    o.push(tc(cx, 310, '10 electrons', { size: 16 }));
  });
  o.push(tc(450, 125, 'Isoelectronic ions: more protons, smaller ion (O²⁻ > F⁻ > Na⁺ > Mg²⁺; sizes schematic)', { size: 16, weight: 700, fill: C.tealDark }));
  bx(o, 50, 350, 380, 100, ['MgO: Mg²⁺ and O²⁻', '2+/2− charges, smaller ions', 'm.p. about 2850 °C'], { size: 17, fill: C.tealLight, edge: C.tealDark });
  bx(o, 470, 350, 380, 100, ['NaCl: Na⁺ and Cl⁻', '1+/1− charges, larger ions', 'm.p. 801 °C'], { size: 17, fill: '#fbf1d2', edge: C.olive });
  return finish(o, 470, 'What makes ionic bonding stronger', ['Attraction is stronger when ions have a higher charge and a smaller radius, because the ions are closer together. Higher charge and smaller ions give MgO a much higher melting point than NaCl.']);
}
export const figures = [{ name: '01-ion-strength', after: '## What makes an ionic lattice stronger', svg: fig(),
  alt: 'Four isoelectronic ions with 10 electrons each shrink as proton number rises: O2- (8 protons), F- (9), Na+ (11), Mg2+ (12). Below, MgO has 2+/2- charges and smaller ions and melts at about 2850 degrees Celsius; NaCl has 1+/1- charges and larger ions and melts at 801 degrees Celsius.',
  caption: 'Ion size and charge: more protons shrink isoelectronic ions, and MgO melts far higher than NaCl.' }];
