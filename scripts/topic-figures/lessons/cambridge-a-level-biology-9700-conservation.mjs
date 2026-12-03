// Cambridge 9700 18.3.4: assisted reproduction in mammals (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-conservation';
export const figures = [
  fig('01-assisted-reproduction-steps', '## Assisted reproduction (18.3.4)',
    rowsFig('Assisted reproduction in mammals: seven steps', [
      { head: '1. Hormones', text: 'Stimulate many follicles in the female.' },
      { head: '2. Eggs', text: 'Collect eggs.' },
      { head: '3. Sperm', text: 'Collect sperm (or thaw frozen sperm).' },
      { head: '4. IVF', text: 'Fertilise in a dish.' },
      { head: '5. Culture', text: 'Culture embryos for a few days.' },
      { head: '6. Embryo transfer', text: 'Into a hormone-prepared uterus (or freeze the embryos).' },
      { head: '7. Surrogacy', text: 'Carried by another female, same or closely related species.' },
    ], { per: 4, size: 16, gapX: 36,
      foot: 'Why: more offspring per valuable female; breed animals that will not or cannot mate; add genetic diversity using stored gametes.' }),
    'Seven boxes in order: 1 hormones to stimulate many follicles in the female; 2 collect eggs; 3 collect sperm or thaw frozen sperm; 4 IVF, fertilising in a dish; 5 culture embryos for a few days; 6 embryo transfer into a hormone-prepared uterus, or freeze the embryos; 7 surrogacy, where the embryo is carried by another female of the same or a closely related species. The reasons are more offspring per valuable female, breeding animals that will not or cannot mate, and adding genetic diversity using stored gametes.',
    'Assisted reproduction gives more offspring per valuable female and can add genetic diversity.'),
];
