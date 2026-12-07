// Figure for Cambridge A Level Chemistry 9701 (AS), 11.4 Reactions of chlorine: three disproportionations (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-the-reactions-of-chlorine';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Cl₂ + H₂O', 'water'], ['Cl: 0 → −1 and +1'], ['HCl + HOCl', 'chloric(I) acid']],
    [['Cl₂ + 2NaOH(aq)', 'cold'], ['Cl: 0 → −1 and +1'], ['NaCl + NaClO', 'sodium chlorate(I)']],
    [['3Cl₂ + 6NaOH(aq)', 'hot'], ['Cl: 0 → −1 and +5'], ['5NaCl + NaClO₃ + 3H₂O', 'sodium chlorate(V)']],
  ], { y0: 120, rh: 108, boxH: 84, size: 17 });
  return finish(o, y, 'Chlorine disproportionates in three reactions', ['In each case the same element is both oxidised and reduced. Cold alkali gives the water products with both acids neutralised. Hot alkali gives Cl⁻ : ClO₃⁻ in the ratio 5 : 1.']);
}
export const figures = [{ name: '01-three-disproportionations', after: '## Three disproportionations compared', svg: fig(),
  alt: 'Chlorine with water gives HCl and HOCl (oxidation numbers 0 to -1 and +1). Chlorine with cold NaOH gives NaCl and NaClO (-1 and +1). Chlorine with hot NaOH gives NaCl and NaClO3 (-1 and +5).',
  caption: 'Chlorine with water, cold alkali and hot alkali: oxidation numbers of the chlorine products.' }];
