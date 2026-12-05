// Cambridge IGCSE Biology 0610 14.3: glands, where they are, and the hormones they secrete.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'hormones';
export const facts = ['adrenal glands', 'pancreas', 'testes', 'ovaries', 'adrenaline', 'insulin', 'glucagon', 'testosterone', 'oestrogen'];
export const figures = [{
  name: '01-glands', after: '## 14.3.2 and 14.3.5 Glands and their hormones',
  svg: grid('Glands and their hormones', 'Each hormone is carried by the blood to its target organs',
    ['Gland', 'Where', 'Hormone'],
    [['Adrenal glands', 'On top of each kidney', 'Adrenaline'],
     ['Pancreas', 'Below the stomach', 'Insulin; glucagon (Extended only)'],
     ['Testes', 'Scrotum (male)', 'Testosterone'],
     ['Ovaries', 'Either side of the uterus (female)', 'Oestrogen']],
    [220, 360, 320], { W: 960, size: 20 }),
  alt: 'A table of glands and their hormones. The adrenal glands, on top of each kidney, secrete adrenaline. The pancreas, below the stomach, secretes insulin and, for Extended, glucagon. The testes, in the scrotum of a male, secrete testosterone. The ovaries, either side of the uterus in a female, secrete oestrogen.',
  caption: 'Adrenal glands secrete adrenaline, the pancreas insulin and glucagon, the testes testosterone and the ovaries oestrogen.',
}];
