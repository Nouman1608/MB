import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-ussr-control-eastern-europe-revision-notes';
export const figures = H.figure({
  name: '01-challenges-to-control', after: '## Timeline to learn',
  title: 'How secure was Soviet control?', sub: 'Challenges to the system and what happened',
  alt: 'Timeline of challenges to Soviet control: East German rising 1953 crushed; Hungary 1956 crushed; Berlin Wall 1961 stops the exodus; Prague Spring 1968 ended by invasion; Solidarity 1980 recognised then banned under martial law in 1981 but surviving; and 1989, when Solidarity won elections, the Wall opened and communist rule ended in Czechoslovakia and Romania.',
  caption: 'Force or barriers held the bloc in 1953, 1956, 1961 and 1968; the 1980s exposed its weakness.',
}, (add) => {
  add((y) => H.legend(y, [['Control reasserted', 'rust'], ['Control weakened or lost', 'teal']]), 18);
  add((y) => H.timeline(y, [
    ['1953', 'Rising in East Germany crushed by Soviet troops', 'rust'],
    ['1956', 'Hungarian Rising: Soviet tanks attack Budapest; Kádár installed', 'rust'],
    ['1961', 'Berlin Wall stops the exodus but becomes a symbol of repression', 'rust'],
    ['1968', 'Prague Spring ended by Warsaw Pact invasion', 'rust'],
    ['August 1980', 'Gdańsk Agreement recognises Solidarity, an independent union', 'teal'],
    ['December 1981', 'Martial law: Solidarity banned but survives underground', 'rust'],
    ['June 1989', "Solidarity wins Poland's partly free elections", 'teal'],
    ['9 November 1989', 'Berlin Wall opened', 'teal'],
    ['Nov-Dec 1989', 'Velvet Revolution in Czechoslovakia; Ceaușescu falls in Romania', 'teal'],
    ['1991', 'Warsaw Pact dissolved; USSR breaks up', 'teal'],
  ]));
});
