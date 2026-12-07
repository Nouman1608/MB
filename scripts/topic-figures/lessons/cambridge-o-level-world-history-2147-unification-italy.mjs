import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-unification-italy';
export const figures = H.figure({
  name: '01-stages-of-unity', after: "## Completing unity, 1861–70",
  title: 'Italy unified in stages, 1859-70', sub: 'Colour shows the immediate means of each gain',
  alt: 'Stages of Italian unification: Lombardy gained in 1859 after war with French help; central states annexed by plebiscite in 1860; Sicily and Naples taken by Garibaldi in 1860; Kingdom of Italy proclaimed in 1861; Venetia gained in 1866 through the Prussian war against Austria; Italian troops enter Rome in 1870.',
  caption: 'The kingdom proclaimed in 1861 was still missing Venetia and Rome.',
}, (add) => {
  add((y) => H.legend(y, [['War with an ally', 'rust'], ['Vote, volunteers or troops', 'teal'], ['Proclamation', 'mustard']]), 18);
  add((y) => H.timeline(y, [
    ['1859', 'Lombardy to Piedmont after war with France as ally (Magenta, Solferino)', 'rust'],
    ['March 1860', 'Central states annexed by plebiscite; Nice and Savoy go to France', 'teal'],
    ['May-Oct 1860', 'Garibaldi takes Sicily and Naples and hands them to Victor Emmanuel', 'teal'],
    ['March 1861', 'Kingdom of Italy proclaimed', 'mustard'],
    ['1866', 'Venetia gained after Prussia and Italy fight Austria', 'rust'],
    ['September 1870', 'Italian troops enter Rome', 'teal'],
  ]));
  add(H.note('Look behind the means: every major gain except the south (1860) depended on French or Prussian armies.', 'white'));
});
