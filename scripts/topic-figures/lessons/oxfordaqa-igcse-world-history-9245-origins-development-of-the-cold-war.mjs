import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-world-history-9245-origins-development-of-the-cold-war';
export const figures = H.figure({
  name: '01-berlin-crisis', after: "### The division of Germany",
  title: 'The Berlin crisis, 1948-49', sub: 'From the new currency to two German states',
  alt: 'Flow: western zones merge and introduce a new currency in 1948; Stalin blockades West Berlin in June 1948; the West supplies it by airlift; the blockade ends in May 1949, while flights continue to 30 September 1949. Below, the 1949 results: NATO, the Federal Republic and the German Democratic Republic.',
  caption: 'The Blockade was a response to the new currency; the airlift supplied West Berlin, and flights continued to 30 September 1949.',
}, (add) => {
  add((y) => H.flow(y, [
    { title: '1948: western zones merge', items: ['A new currency is introduced'], tone: 'blue' },
    { title: 'June 1948: Blockade', items: ['In response, Stalin cuts the land routes into West Berlin'], tone: 'rust' },
    { title: 'Airlift', items: ['Supplies flown in from June 1948; flights continued to 30 September 1949'], tone: 'blue' },
    { title: 'May 1949: the Blockade ends', tone: 'mustard' },
  ]), 20);
  add(H.heading('Also in 1949'), 8);
  add((y) => H.row(y, [
    { title: 'NATO (April)', items: ['Twelve states; collective defence'], center: true },
    { title: 'Federal Republic (May)', items: ['West German state'], center: true },
    { title: 'GDR (October)', items: ['East German state'], center: true },
  ]));
});
