// Cambridge O Level Biology 5090 14.3: which gland makes which hormone (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'mammalian-hormones';
export const figures = [{
  name: '01-glands-hormones', after: '## The endocrine glands and their hormones',
  svg: fork('Endocrine glands and their hormones', 'Hormones are carried by the blood to their target organs',
    { head: 'Endocrine glands', body: 'Release hormones directly into the blood', fill: C.cream },
    [
      { head: 'Adrenal glands', fill: C.tealLight, body: ['Adrenaline'] },
      { head: 'Pancreas', fill: C.tealLight, body: ['Insulin', 'Glucagon'] },
      { head: 'Pituitary gland', fill: C.tealLight, body: ['FSH', 'LH'] },
      { head: 'Testes', fill: C.tealLight, body: ['Testosterone'] },
      { head: 'Ovaries', fill: C.tealLight, body: ['Oestrogen', 'Progesterone'] },
    ], { W: 1200, size: 18, gap: 24, srcW: 520, drop: 60 }),
  alt: 'A box labelled endocrine glands, which release hormones directly into the blood, has five arrows to five glands and their hormones. Adrenal glands: adrenaline. Pancreas: insulin and glucagon. Pituitary gland: FSH and LH. Testes: testosterone. Ovaries: oestrogen and progesterone.',
  caption: 'Match each gland to the hormone or hormones it makes.',
}];
