// Cambridge O Level Biology 5090 8.2: the route of food along the gut (lesson and notes agree).
import { C, stack, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'human-digestive-system';
export const figures = [{
  name: '01-gut-route', after: '## The main regions',
  svg: stack('The route of food along the gut', 'Regions in the order food passes through them', [
    { head: 'Mouth', body: 'Ingestion; chewing; saliva with amylase', fill: C.cream },
    { head: 'Oesophagus', body: 'Carries food to the stomach', fill: C.tealLight },
    { head: 'Stomach', body: 'Churning; hydrochloric acid and protease', fill: C.tealLight },
    { head: 'Duodenum', body: 'Receives bile and pancreatic juice; chemical digestion', fill: C.tealLight },
    { head: 'Ileum', body: 'Chemical digestion; absorption of nutrients', fill: C.tealLight },
    { head: 'Colon', body: 'Absorbs water', fill: C.tealLight },
    { head: 'Rectum and anus', body: 'Egestion of faeces', fill: '#d9ead3' },
  ], { boxW: 700, gap: 30, size: 17 }),
  alt: 'Seven boxes joined by downward arrows showing the route of food. Mouth: ingestion, chewing and saliva with amylase. Oesophagus: carries food to the stomach. Stomach: churning, hydrochloric acid and protease. Duodenum: receives bile and pancreatic juice, and chemical digestion. Ileum: chemical digestion and absorption of nutrients. Colon: absorbs water. Rectum and anus: egestion of faeces.',
  caption: 'Food passes along the gut from mouth to anus, with a different job in each region.',
}];
