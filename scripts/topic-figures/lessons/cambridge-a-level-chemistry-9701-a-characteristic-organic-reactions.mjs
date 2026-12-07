// Figure for Cambridge A Level Chemistry 9701, Characteristic organic reactions: classification table (notes).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-characteristic-organic-reactions';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['arene / phenol ring'], ['attacked by', 'an electrophile'], ['electrophilic substitution', 'H replaced']],
    [['acyl chloride C=O'], ['attacked by', 'a nucleophile'], ['addition–elimination', 'Cl replaced via intermediate']],
    [['alkene C=C'], ['attacked by', 'an electrophile'], ['electrophilic addition', 'added across']],
    [['aldehyde / ketone C=O'], ['attacked by a', 'nucleophile (CN⁻)'], ['nucleophilic addition', 'added across']],
    [['halogenoalkane sp³ C'], ['attacked by', 'a nucleophile'], ['nucleophilic substitution', 'X replaced']],
    [['alkane, UV'], ['attacked by', 'a radical'], ['free-radical substitution', 'H replaced']],
  ], { y0: 105, rh: 78, boxH: 62 });
  return finish(o, y, 'Classifying organic reactions', ['Classify by the substrate, not the reagent: NH₃ is a nucleophile in substitution with bromoethane but takes part in addition–elimination with ethanoyl chloride.']);
}
export const figures = [{ name: '01-classification', after: '## How to classify a reaction you are given', svg: fig(),
  alt: 'Six rows linking substrate, attacking species and mechanism: arene or phenol ring attacked by an electrophile gives electrophilic substitution; acyl chloride C=O attacked by a nucleophile gives addition-elimination; alkene C=C attacked by an electrophile gives electrophilic addition; aldehyde or ketone C=O attacked by a nucleophile CN- gives nucleophilic addition; halogenoalkane sp3 carbon attacked by a nucleophile gives nucleophilic substitution; alkane with UV attacked by a radical gives free-radical substitution.',
  caption: 'Classifying reactions: the substrate and the attacking species decide the mechanism.' }];
