import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-pakistan-studies-9236-eighteenth-amendment-and-2013-elections';
export const figures = H.figure({
  name: '01-eighteenth-amendment', after: "### The 18th Amendment (April 2010)",
  title: 'What the 18th Amendment changed', sub: 'Passed in April 2010',
  alt: 'Concept diagram of the 18th Amendment in four areas: President and Prime Minister, the provinces, rights and the constitution, and judges and elections of leaders.',
  caption: 'The 18th Amendment shifted power to the Prime Minister and parliament and devolved subjects to the provinces.',
}, (add) => {
  add((y) => H.card(250, y, 400, { title: '18th Amendment (2010)', tone: 'mustard', center: true }), 8);
  add((y) => ({ svg: [236, 664].map((x) => H.down(x, y, 36)).join(''), h: 36 }), 8);
  add((y) => H.row(y, [
    { title: 'Executive', items: ["President's discretionary power to dissolve the National Assembly removed", 'Prime Minister is chief executive', 'Third-term bar removed'], tone: 'teal', bullets: true },
    { title: 'Provinces', items: ['Concurrent List abolished and subjects devolved', 'NWFP renamed Khyber Pakhtunkhwa'], tone: 'teal', bullets: true },
  ]), 12);
  add((y) => H.row(y, [
    { title: 'Rights and constitution', items: ['Article 25A: right to education aged 5-16', 'Suspending the constitution made high treason'], tone: 'teal', bullets: true },
    { title: 'Judges', items: ['Judicial Commission for appointing judges', 'The 19th Amendment later adjusted this procedure'], tone: 'teal', bullets: true },
  ]));
});
