import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-causes-first-world-war';
export const figures = H.figure({
  name: '01-causes-layers', after: "## How did the assassination lead to war?",
  title: 'Long-term, short-term and trigger', sub: 'How each cause connects to the war',
  alt: 'Causes of the First World War in three layers. Long-term: Balkan rivalry between Austria-Hungary and Russia, alliances and military plans, and the naval race. Short-term: the Moroccan crises, and the Bosnian Crisis and Balkan Wars. Trigger: the assassination. Below, the July 1914 chain from Sarajevo on 28 June to the British declaration of war on 4 August.',
  caption: 'Sort the causes into three layers, then show how each step of the July crisis led to the next.',
}, (add) => {
  add(H.heading('Long-term'), 8);
  add((y) => H.row(y, [
    { title: 'Balkan rivalry', items: ['Austria-Hungary against Russia: made a local Balkan crisis a Great Power crisis'], tone: 'teal', center: true },
    { title: 'Alliances and war plans', items: ['Turned a local war into a continental war'], tone: 'teal', center: true },
    { title: 'Naval race', items: ['Made Britain see Germany as its main threat'], tone: 'teal', center: true },
  ]));
  add(H.heading('Short-term'), 8);
  add((y) => H.row(y, [
    { title: 'Moroccan crises', items: ['Tightened the Entente and German fears of encirclement'], tone: 'mustard', center: true },
    { title: 'Bosnian Crisis and Balkan Wars', items: ['Left Russia unwilling to back down again'], tone: 'mustard', center: true },
  ]));
  add(H.heading('Trigger'), 8);
  add((y) => H.card(210, y, 480, { title: 'Assassination at Sarajevo', items: ['Gave Austria-Hungary a reason to crush Serbia'], tone: 'rust', center: true }), 20);
  add(H.heading('The July crisis, 1914'), 8);
  add((y) => H.timeline(y, [
    ['28 June', 'Assassination at Sarajevo', 'rust'],
    ['5-6 July', "Germany's blank cheque to Austria-Hungary"],
    ['23 July', 'Austrian ultimatum to Serbia'],
    ['28 July', 'Austria-Hungary declares war on Serbia'],
    ['30 July', 'Russia mobilises'],
    ['1 and 3 August', 'Germany declares war on Russia, then France'],
    ['4 August', 'Belgium invaded; Britain declares war'],
  ]));
});
