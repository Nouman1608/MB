// Figure for Cambridge A Level Chemistry 9701, Arenes: reactions of benzene (a-d, f from the notes' table).
import { C, t, tc, bx, finish, hubRows, benzene } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-arenes';
function fig() {
  const o = [];
  const hub = (o2, x, y, w, h) => { bx(o2, x, y, w, h, [''], { fill: '#fbf1d2', edge: C.olive }); benzene(o2, x + w / 2, y + h / 2 - 12, 42); o2.push(tc(x + w / 2, y + h / 2 + 76, 'benzene', { size: 18, weight: 700, fill: C.olive })); };
  const y = hubRows(o, [], [
    [['Cl₂ + AlCl₃  or  Br₂ + AlBr₃'], ['chlorobenzene /', 'bromobenzene']],
    [['conc. HNO₃ + conc. H₂SO₄', '25–60 °C'], ['nitrobenzene']],
    [['CH₃Cl, AlCl₃, heat'], ['methylbenzene']],
    [['CH₃COCl, AlCl₃, heat'], ['phenylethanone']],
    [['H₂, Pt or Ni, heat', '(addition, not substitution)'], ['cyclohexane']],
  ], { y0: 105, rh: 84, boxH: 66, hubDraw: hub, hubW: 180, ax1: 262 });
  return finish(o, y + 4, 'Reactions of benzene', ['The first four are electrophilic substitution: the ring H is replaced and the delocalised ring is kept. Hot alkaline KMnO₄ then dilute acid oxidises an alkylbenzene (methylbenzene) to benzoic acid.']);
}
export const figures = [{ name: '01-benzene-reactions', after: '## Benzene and methylbenzene side by side', svg: fig(),
  alt: 'Benzene reacts with Cl2 and AlCl3 or Br2 and AlBr3 to give chlorobenzene or bromobenzene; with concentrated HNO3 and concentrated H2SO4 at 25 to 60 C to give nitrobenzene; with CH3Cl, AlCl3 and heat to give methylbenzene; with CH3COCl, AlCl3 and heat to give phenylethanone; and with H2 over Pt or Ni with heat to give cyclohexane.',
  caption: 'Reactions of benzene: four electrophilic substitutions (halogenation, nitration, alkylation, acylation) and hydrogenation to cyclohexane.' }];
