// Figure for Cambridge A Level Chemistry 9701, Phenylamine and azo compounds: preparation in three stages (notes table).
import { C, t, tc, finish, chainRow } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-phenylamine-and-azo-compounds';
function fig() {
  const o = [];
  chainRow(o, 190, [['benzene', 'C₆H₆'], ['nitrobenzene', 'C₆H₅NO₂'], ['phenylammonium', 'ion', 'C₆H₅NH₃⁺'], ['phenylamine', 'C₆H₅NH₂']],
    [['1 nitration', 'conc. HNO₃ +', 'conc. H₂SO₄,', '25–60 °C'], ['2 reduction', 'Sn + conc. HCl,', 'heat (reflux)'], ['3 liberation', 'NaOH(aq)']], { bw: 170, bh: 100, size: 17 });
  o.push(tc(450, 360, 'NaOH(aq) is needed because the acid in stage 2 protonates the amine.', { size: 17, fill: C.muted }));
  return finish(o, 380, 'Making phenylamine from benzene', ['C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O: six [H] per nitro group, two O atoms removed as 2H₂O and two H added to N.']);
}
export const figures = [{ name: '01-phenylamine-route', after: '## From benzene to phenylamine', svg: fig(),
  alt: 'Three-stage route: benzene to nitrobenzene with concentrated HNO3 and concentrated H2SO4 at 25 to 60 C; nitrobenzene to the phenylammonium ion C6H5NH3+ with Sn and concentrated HCl under reflux; phenylammonium ion to phenylamine C6H5NH2 with NaOH(aq).',
  caption: 'Phenylamine from benzene: nitration, reduction with Sn and conc. HCl (giving the phenylammonium ion), then NaOH(aq) to liberate the amine.' }];
