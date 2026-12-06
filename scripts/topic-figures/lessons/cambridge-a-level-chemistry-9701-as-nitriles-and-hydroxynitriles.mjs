// Figure for Cambridge A Level Chemistry 9701 (AS), Nitriles and hydroxynitriles: the three reactions (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-nitriles-and-hydroxynitriles';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['CH₃CH₂Br', 'halogenoalkane'], ['KCN in ethanol, heat', 'nucleophilic substitution'], ['CH₃CH₂CN', 'nitrile (one more carbon)']],
    [['CH₃CHO', 'aldehyde'], ['HCN, KCN catalyst, heat', 'nucleophilic addition'], ['CH₃CH(OH)CN', 'hydroxynitrile (one more carbon)']],
    [['CH₃CH₂CN', 'nitrile'], ['dilute acid, heat; or dilute', 'alkali, heat, then acidify'], ['CH₃CH₂COOH', 'carboxylic acid (hydrolysis)']],
  ], { y0: 115, rh: 105, boxH: 82, size: 17 });
  return finish(o, y, 'The three nitrile reactions', ['Hydrolysis: CH₃CH₂CN + 2H₂O + HCl → CH₃CH₂COOH + NH₄Cl. The first two reactions add one carbon; hydrolysis keeps the carbon count.']);
}
export const figures = [{ name: '01-three-reactions', after: '## Hydrolysis of nitriles', svg: fig(),
  alt: 'CH3CH2Br with KCN in ethanol and heat gives the nitrile CH3CH2CN by nucleophilic substitution. CH3CHO with HCN and KCN catalyst gives CH3CH(OH)CN by nucleophilic addition. CH3CH2CN with dilute acid and heat, or dilute alkali and heat then acidify, gives CH3CH2COOH by hydrolysis.',
  caption: 'Making nitriles and hydroxynitriles, and hydrolysing a nitrile to a carboxylic acid.' }];
