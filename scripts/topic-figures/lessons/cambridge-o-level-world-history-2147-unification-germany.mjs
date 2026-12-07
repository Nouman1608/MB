import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-unification-germany';
export const figures = H.figure({
  name: '01-three-wars', after: "## How far was Bismarck responsible?",
  title: "Bismarck's three wars", sub: 'How each came about and what it changed',
  alt: 'Flow of three wars: 1864 against Denmark over Schleswig-Holstein, taking the duchies; 1866 against Austria, excluding it from Germany; 1870-71 against France, bringing the southern states in, creating the German Empire and taking Alsace and much of Lorraine.',
  caption: 'Denmark in 1864, Austria in 1866 and France in 1870-71: three wars, three results.',
}, (add) => {
  add((y) => H.flow(y, [
    { title: '1864: war with Denmark', items: ['Schleswig-Holstein question; Prussia fights alongside Austria', 'Result: duchies taken from Denmark'], tone: 'teal' },
    { title: '1866: war with Austria', items: ['Quarrels over the duchies; Russian goodwill, French neutrality and an Italian alliance; Königgrätz', 'Result: Austria excluded; North German Confederation (1867)'], tone: 'blue' },
    { title: '1870-71: war with France', items: ['Hohenzollern candidature; edited Ems telegram; France declares war; Sedan', 'Result: south joins; German Empire; Alsace and much of Lorraine taken'], tone: 'rust' },
  ], { x: 40, w: 820 }));
  add(H.note('Test the claim: Moltke, Roon, industry, the Zollverein and the mistakes of Austria and France mattered as well as Bismarck.'));
});
