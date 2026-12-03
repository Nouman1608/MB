// Cambridge O Level Biology 5090 8.3: two routes out of a villus (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'absorption-and-assimilation';
export const figures = [{
  name: '01-two-routes', after: '## Two routes out of the gut',
  svg: fork('Two routes out of a villus', 'Different nutrients leave by different vessels',
    { head: 'Villus', body: 'Absorbs the products of digestion', fill: C.cream },
    [
      { head: 'Capillaries', body: 'Glucose, amino acids, ions, water-soluble vitamins and water', fill: C.tealLight, then: { head: 'Hepatic portal vein', body: 'Carries them to the liver', fill: '#d9ead3' } },
      { head: 'Lacteal', body: 'Fatty acids and glycerol', fill: C.tealLight, then: { head: 'Into the lymph', body: 'Not the hepatic portal vein', fill: '#d9ead3' } },
    ], { W: 960 }),
  alt: 'A box labelled villus has two arrows leading from it. One arrow goes to the capillaries, which absorb glucose, amino acids, ions, water-soluble vitamins and water; these are then carried by the hepatic portal vein to the liver. The other arrow goes to the lacteal, which absorbs fatty acids and glycerol; these pass into the lymph, not the hepatic portal vein.',
  caption: 'Glucose and amino acids use the capillaries; fatty acids and glycerol use the lacteal.',
}];
