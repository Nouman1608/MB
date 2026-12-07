// Figure for OxfordAQA A-level Chemistry 9620, 3.2.1.2 Physical properties of Period 3 elements: ionisation energy dips and what melting overcomes.
import { C, t, tc, rect, line, tbl, finish, pn, key } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-1-2';
function fig() {
  const o = [];
  pn(o, 50, 110, 800, 270, 'First ionisation energy dips (kJ mol⁻¹)');
  const base = 345, k = 0.15;
  const d = [['Mg', 738, 80, false], ['Al', 578, 190, true], ['P', 1012, 480, false], ['S', 1000, 590, true]];
  d.forEach(([el, v, x, dip]) => {
    o.push(rect(x, base - v * k, 70, v * k, dip ? C.rust : C.teal, C.ink, 2.5, 4));
    o.push(tc(x + 35, base - v * k - 10, String(v), { size: 17, weight: 700 }));
    o.push(tc(x + 35, base + 26, el, { size: 20, weight: 700 }));
  });
  o.push(line(60, base, 840, base, C.ink, 3));
  ['Al: 3p electron', 'removed, higher in', 'energy than 3s'].forEach((s, i) => o.push(t(275, 250 + i * 20, s, { size: 14, weight: i ? 400 : 700, fill: C.rust })));
  ['S: electron removed', 'from a paired 3p', 'orbital'].forEach((s, i) => o.push(t(675, 250 + i * 20, s, { size: 14, weight: i ? 400 : 700, fill: C.rust })));
  key(o, 80, 150, C.rust, 'lower than the element before it', 14);
  const y = tbl(o, ['Element(s)', 'Structure', 'What is overcome on melting'], [200, 190, 410], [
    ['Na, Mg, Al', 'giant metallic', 'metallic bonding (stronger from Na to Al)'],
    ['Si', 'macromolecular', 'many strong covalent bonds (highest melting point)'],
    ['S₈ 128, P₄ 60, Cl₂ 34', 'simple molecular', 'van der Waals forces between molecules: S > P > Cl'],
    ['Ar 18', 'monatomic', 'van der Waals forces between atoms (lowest)'],
  ], { y0: 400, size: 15 });
  o.push(t(60, y + 18, 'Numbers after the formula are electrons per particle.', { size: 14, fill: C.muted }));
  return finish(o, y + 24, 'Period 3: ionisation energy dips and melting', ['When P₄, S₈ or Cl₂ melts, only van der Waals forces between molecules are overcome, not the covalent bonds inside them.']);
}
export const figures = [{ name: '01-dips-and-melting', after: '## Melting point: always name the structure first', svg: fig(),
  alt: 'Two parts. Top: bars for first ionisation energy in kilojoules per mole: Mg 738, Al 578, P 1012, S 1000. Al and S are coloured as dips, lower than the element before: Al because a 3p electron is removed, higher in energy than 3s, and S because the electron comes from a paired 3p orbital. Bottom: a table of what is overcome on melting. Na, Mg and Al are giant metallic, overcoming metallic bonding. Si is macromolecular, with many strong covalent bonds. S8 with 128 electrons, P4 with 60 and Cl2 with 34 are simple molecular, overcoming van der Waals forces between molecules. Ar with 18 electrons is monatomic with the weakest van der Waals forces.',
  caption: 'Period 3: ionisation energy dips at Al and S, and what is overcome when each structure melts.' }];
