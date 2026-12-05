// Figure for AQA A-level Chemistry 7405, Alcohol production: three arrows of hydration of an alkene.
import { C, t, tc, arrow, finish, pnl, node } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-alcohol-production';
function fig() {
  const o = []; pnl(o, 110, 330, 'Hydration of an alkene with steam and an acid catalyst');
  const xs = [70, 340, 610], w = 220, y = 190, h = 190;
  const steps = [
    ['Step 1', 'arrow from', 'the C=C bond', 'to H^+^', 'forms a carbocation', ' '],
    ['Step 2', 'arrow from', 'a lone pair on O of H₂O', 'to the C^+^', 'forms R–OH₂^+^', ' '],
    ['Step 3', 'arrow from', 'the O–H bond of R–OH₂^+^', 'to O', 'forms the alcohol,', 'H^+^ regenerated'],
  ];
  steps.forEach((s, i) => {
    node(o, xs[i], y, w, h, s.slice(0), { size: 17, fill: i === 2 ? '#e3efe2' : C.tealLight });
    if (i < 2) o.push(arrow(xs[i] + w + 4, y + h / 2, xs[i + 1] - 4, y + h / 2, { w: 4 }));
  });
  o.push(tc(450, 410, 'H^+^ is used in step 1 and given back in step 3, so it is a catalyst.', { size: 17, fill: C.muted }));
  return finish(o, 440, 'Hydration: the three arrows', ['Where the alkene is unsymmetrical, the more stable carbocation (tertiary > secondary > primary) gives the major alcohol.']);
}
export const figures = [{ name: '01-hydration-three-steps', after: '## Hydration of alkenes beyond ethene', svg: fig(),
  alt: 'Three steps of alkene hydration. Step 1: an arrow from the C=C bond to H+ forms a carbocation. Step 2: an arrow from a lone pair on the oxygen of water to C+ forms R-OH2+. Step 3: an arrow from the O-H bond of R-OH2+ to oxygen forms the alcohol and regenerates H+.',
  caption: 'Hydration of an alkene: C=C to H⁺, lone pair on O of H₂O to C⁺, then O–H bond to O, regenerating H⁺.' }];
