// Figure for Cambridge IGCSE Commerce 0715, Advertising (5.1.1): the four types of advertising.
import { C, gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';
export const slug = 'cambridge-igcse-commerce-0715-advertising';
function types() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Informative', lines: [['Gives facts', C.ink], ['Pro: helps informed choice', C.tealDark], ['Con: may not persuade', C.rust]] },
    { head: 'Persuasive', lines: [['Changes opinions', C.ink], ['Pro: builds loyalty and image', C.tealDark], ['Con: costly; can exaggerate', C.rust]] },
    { head: 'Collective (generic)', lines: [['A group of producers promotes a product type', C.ink], ['Pro: shared cost; grows whole market', C.tealDark], ['Con: rivals benefit too', C.rust]] },
    { head: 'Competitive', lines: [['Challenges rivals', C.ink], ['Pro: wins customers from rivals', C.tealDark], ['Con: may provoke response; legal risk if untrue', C.rust]] },
  ], { y0: 110, bullets: false });
  return finish(o, y, 'The four types of advertising', ['Match each type to its key idea, then give one pro and one con.', ['Collective advertising is paid for by a group, so rivals gain from it as well.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-advertising-types', after: '## What are the purposes and types of advertising? (5.1.1)', svg: types(),
    alt: 'Four cards for the types of advertising. Informative gives facts, with the pro of helping informed choice and the con that it may not persuade. Persuasive changes opinions, building loyalty and image but costly and able to exaggerate. Collective or generic advertising is a group of producers promoting a product type, sharing cost and growing the whole market but rivals benefit too. Competitive challenges rivals and wins customers from them, but may provoke a response and carries legal risk if untrue.',
    caption: 'Each type of advertising has a key idea, a pro and a con.' },
];
