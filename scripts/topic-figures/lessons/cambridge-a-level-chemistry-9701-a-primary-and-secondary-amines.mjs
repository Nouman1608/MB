// Figure for Cambridge A Level Chemistry 9701, Primary and secondary amines: the four routes (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-primary-and-secondary-amines';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['(a) CH₃CH₂Br + 2NH₃'], ['in ethanol, heat', 'under pressure'], ['CH₃CH₂NH₂ + NH₄Br', 'primary']],
    [['(b) CH₃CH₂Br + CH₃CH₂NH₂'], ['in ethanol, heat', 'in a sealed tube'], ['(CH₃CH₂)₂NH + HBr', 'secondary']],
    [['(c) CH₃CONHCH₃ + 4[H]'], ['LiAlH₄'], ['CH₃CH₂NHCH₃ + H₂O', 'secondary (N substituents kept)']],
    [['(d) CH₃CN + 4[H]'], ['LiAlH₄ or H₂/Ni'], ['CH₃CH₂NH₂', 'primary']],
  ], { y0: 110, rh: 96, boxH: 76, lw: 290, ax1: 352, ax2: 560, rx: 572, rw: 278 });
  return finish(o, y, 'Four routes to amines', ['Routes (a) and (b) can over-substitute (excess NH₃ favours the primary amine); routes (c) and (d) give a single product. LiAlH₄ changes C=O to CH₂ and leaves the groups on N alone.']);
}
export const figures = [{ name: '01-four-routes', after: '## Classifying amines', svg: fig(),
  alt: 'Four routes to amines. (a) CH3CH2Br with 2NH3 in ethanol, heat under pressure, gives CH3CH2NH2 and NH4Br, a primary amine. (b) CH3CH2Br with CH3CH2NH2 gives (CH3CH2)2NH and HBr, a secondary amine. (c) CH3CONHCH3 with LiAlH4 gives CH3CH2NHCH3 and H2O. (d) CH3CN with LiAlH4 or H2/Ni gives CH3CH2NH2.',
  caption: 'Four routes to amines: halogenoalkane with NH₃ (a) or a primary amine (b); amide reduction (c); nitrile reduction (d).' }];
