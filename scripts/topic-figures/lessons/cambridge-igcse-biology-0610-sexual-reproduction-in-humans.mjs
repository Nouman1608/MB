// Cambridge IGCSE Biology 0610 16.4: route of sperm and route of an egg (Core).
import { C, chains, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'sexual-reproduction-in-humans';
export const facts = ['testes', 'sperm ducts', 'prostate gland', 'urethra', 'penis', 'ovary', 'oviduct', 'uterus', 'fertilisation', 'implantation'];
export const figures = [{
  name: '01-routes', after: '## The female reproductive system',
  svg: chains('Route of sperm and route of an egg', 'Core', [
    { label: 'Sperm', fill: C.cream, steps: [{ head: 'Testes', body: 'produce sperm' }, { head: 'Sperm ducts', body: 'carry sperm to the urethra' }, { head: 'Prostate gland', body: 'adds fluid (sperm + fluid = semen)' }, { head: 'Urethra', body: 'carries semen' }, { head: 'Penis', body: 'semen leaves the body' }] },
    { label: 'Egg', fill: C.tealLight, steps: [{ head: 'Ovary', body: 'produces and releases the egg cell' }, { head: 'Oviduct', body: 'fertilisation happens here' }, { head: 'Uterus', body: 'the embryo implants in the lining (implantation)' }] },
  ], { W: 1300, labelW: 140, size: 17, gap: 34, rowGap: 30 }),
  alt: 'Two routes. For sperm: the testes produce sperm; the sperm ducts carry sperm to the urethra; the prostate gland adds fluid, and sperm plus fluid is semen; the urethra carries the semen; it leaves the body through the penis. For an egg: the ovary produces and releases the egg cell; the oviduct is where fertilisation happens; in the uterus the embryo implants in the lining.',
  caption: 'Sperm travel from the testes out through the penis; an egg travels from the ovary to the oviduct, where fertilisation happens, and then to the uterus.',
}];
