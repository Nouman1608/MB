// Figures for OxfordAQA International GCSE Sociology 9292, Stigmatised Identities and Othering (3.2.2.3).
// All content is the lesson's own (Goffman's types of stigma, Becker's master status, othering and Fanon, consequences and resistance).
import { C, card, cardRow, finish, t, arrow, rect } from './oxfordaqa-igcse-sociology-9292-helpers.mjs';

export const slug = 'oxfordaqa-igcse-sociology-9292-stigmatised-identities-and-othering';

// ---------- 1. Goffman: stigma ----------
function goffman() {
  const o = [];
  const a = card(50, 100, 800, 'Goffman, Stigma (1963)', 'Stigma is an attribute that is deeply discrediting: one characteristic overshadows everything else about the person. The result is a spoiled identity.', { fill: C.cream, edge: C.olive, size: 15, tsize: 17 });
  o.push(a.svg);
  const y1 = 100 + a.h + 20;
  o.push(t(50, y1 + 16, 'Three types of stigma', { size: 18, weight: 700 }));
  const row = cardRow(50, y1 + 28, 800, 16, [
    { title: 'Physical', body: 'Visible bodily differences or disabilities.', fill: C.tealLight, edge: C.tealDark },
    { title: 'Character', body: 'Attributes seen as moral failings: a criminal record, addiction, mental illness, unemployment.', fill: C.tealLight, edge: C.tealDark },
    { title: '“Tribal”', body: 'Attached to race, nation or religion; can be passed down through families.', fill: C.tealLight, edge: C.tealDark },
  ], { size: 14, tsize: 17 });
  o.push(row.svg);
  const y2 = y1 + 28 + row.h + 20;
  const row2 = cardRow(50, y2, 800, 24, [
    { title: 'DISCREDITED: stigma is visible or known', body: 'May try covering: reducing how noticeable the stigma is in interaction.', fill: '#f3d9c8', edge: C.rust },
    { title: 'DISCREDITABLE: stigma is hidden', body: 'May try passing: concealing it, for example hiding a prison record from an employer.', fill: '#dfe9f6', edge: C.blue },
  ], { size: 14, tsize: 16 });
  o.push(row2.svg);
  return finish('Goffman: stigma and spoiled identity', o.join(''), y2 + row2.h + 24, [
    'Stigma is managed in everyday encounters: it is not simply a fixed fact.',
    'Do not confuse discredited (known) with discreditable (hidden).',
  ]);
}

// ---------- 2. Master status ----------
function master() {
  const o = [];
  const specs = [
    { title: 'Deviant label applied', body: 'Becker: a label is successfully applied to a person.', fill: C.cream, edge: C.olive },
    { title: 'Master status', body: 'The label overrides all other statuses: “an ex-prisoner” first; parent, worker or neighbour second.', fill: '#f3d9c8', edge: C.rust },
    { title: 'Excluded', body: 'The person is excluded from work and respect.', fill: '#dfe9f6', edge: C.blue },
    { title: 'Self-fulfilling prophecy', body: 'It may become harder to stay within the law.', fill: C.tealLight, edge: C.tealDark },
  ];
  const n = specs.length, gap = 34, w = (800 - gap * (n - 1)) / n;
  const row = cardRow(50, 130, 800, gap, specs, { size: 14, tsize: 16, pad: 12 });
  o.push(row.svg);
  for (let i = 0; i < n - 1; i++) {
    const x = 50 + (i + 1) * w + i * gap;
    o.push(arrow(x + 3, 130 + row.h / 2, x + gap - 3, 130 + row.h / 2, { w: 3 }));
  }
  return finish('Stigma, labelling and master status', o.join(''), 130 + row.h + 30, [
    'Goffman’s ideas link to Becker’s labelling theory.',
    'A deviant label can override every other status a person has.',
  ]);
}

// ---------- 3. Othering and Fanon ----------
function othering() {
  const o = [];
  const l = card(50, 100, 400, 'OTHERING', ['Defining a group as fundamentally different from, and usually inferior to, “us”.', 'The group becomes “them”: strange, threatening or less human. Diverse people are simplified into a single stereotype, which justifies treating them unequally.'], { fill: C.cream, edge: C.olive, size: 14, tsize: 17 });
  o.push(l.svg);
  const ex = card(50, 100 + l.h + 14, 400, 'Seen in', ['Media portrayals of migrants or refugees as a threat', 'Colonial rule justified as a “civilising” mission', 'Minorities blamed for social problems', 'Caste-based exclusion, such as Dalits in India'], { fill: '#ffffff', edge: C.panelEdge, size: 13, tsize: 16, tfill: C.ink });
  o.push(ex.svg);
  const f1 = card(480, 100, 370, 'Fanon: colonial racism', 'Frantz Fanon, Black Skin, White Masks (1952).', { fill: '#f3d9c8', edge: C.rust, size: 14, tsize: 17 });
  o.push(f1.svg);
  const y2 = 100 + f1.h + 34;
  o.push(arrow(665, 100 + f1.h + 3, 665, y2 - 3, { w: 3 }));
  const f2 = card(480, y2, 370, 'Taught to see themselves through the coloniser’s eyes', '', { fill: '#dfe9f6', edge: C.blue, size: 14, tsize: 16 });
  o.push(f2.svg);
  const y3 = y2 + f2.h + 34;
  o.push(arrow(665, y2 + f2.h + 3, 665, y3 - 3, { w: 3 }));
  const f3 = card(480, y3, 370, 'Absorbing the view of inferiority', 'Othering damages how a group is treated and how its members see themselves.', { fill: C.tealLight, edge: C.tealDark, size: 14, tsize: 16 });
  o.push(f3.svg);
  const bottom = Math.max(100 + l.h + 14 + ex.h, y3 + f3.h);
  return finish('Othering and Fanon', o.join(''), bottom + 24, [
    'Othering is not simply “being different”: it defines a group as inferior.',
    'Fanon, The Wretched of the Earth (1961): colonialism dehumanised colonised peoples.',
  ]);
}

// ---------- 4. Consequences and resistance ----------
function consequences() {
  const o = [];
  const row = cardRow(50, 100, 800, 14, [
    { title: 'Discrimination', body: 'Being refused housing or jobs', fill: '#f3d9c8', edge: C.rust },
    { title: 'Exclusion', body: 'Being avoided socially or segregated', fill: '#f3d9c8', edge: C.rust },
    { title: 'Internalisation', body: 'Coming to see oneself as inferior (Fanon)', fill: '#f3d9c8', edge: C.rust },
    { title: 'Self-fulfilling prophecy', body: 'A master status pushing someone towards further deviance', fill: '#f3d9c8', edge: C.rust },
  ], { size: 14, tsize: 16, pad: 12 });
  o.push(row.svg);
  const y = 100 + row.h + 14;
  o.push(arrow(450, y, 450, y + 38, { w: 3.5 }));
  o.push(t(470, y + 26, 'but people also resist', { size: 15, weight: 700, fill: C.muted }));
  const r = cardRow(50, y + 46, 800, 24, [
    { title: 'Social movements', body: 'Reclaim stigmatised identities, for example campaigns for disability rights or against caste discrimination.', fill: C.tealLight, edge: C.tealDark },
    { title: 'Individuals', body: 'Challenge labels in everyday interaction, as interactionists would predict.', fill: C.tealLight, edge: C.tealDark },
  ], { size: 14, tsize: 17 });
  o.push(r.svg);
  return finish('Consequences of stigma, and resistance', o.join(''), y + 46 + r.h + 24, [
    'Stigma and othering are forms of social control: both enforce norms and power.',
    'Labels can be resisted or renegotiated.',
  ]);
}

export const figures = [
  { name: '01-goffman-stigma', after: '## Stigmatised identities: Goffman', svg: goffman(),
    alt: 'Goffman defined stigma as a deeply discrediting attribute that produces a spoiled identity. Three types: physical, character (such as a criminal record, addiction, mental illness or unemployment) and tribal (race, nation or religion). Discredited people have a visible or known stigma and may try covering; discreditable people have a hidden stigma and may try passing, such as hiding a prison record from an employer.',
    caption: 'Goffman: three types of stigma, and discredited versus discreditable.' },
  { name: '02-master-status', after: '### Stigma and labelling', svg: master(),
    alt: 'A chain of four steps. A deviant label is applied; it becomes a master status overriding all other statuses, so a person is an ex-prisoner first and a parent, worker or neighbour second; the person is excluded from work and respect; and it may become harder to stay within the law, a self-fulfilling prophecy.',
    caption: 'Becker: a deviant label can become a master status and a self-fulfilling prophecy.' },
  { name: '03-othering-and-fanon', after: '### Fanon and colonial racism', svg: othering(),
    alt: 'Othering defines a group as fundamentally different from and usually inferior to us, simplifying diverse people into a stereotype and justifying unequal treatment; examples include media portrayals of migrants, colonial rule as a civilising mission, minorities blamed for social problems and caste-based exclusion. Fanon argued colonial racism taught colonised people to see themselves through the coloniser\'s eyes and absorb a view of inferiority.',
    caption: 'Othering, and Fanon on how colonial racism affects self-image.' },
  { name: '04-consequences-and-resistance', after: '## Consequences and resistance', svg: consequences(),
    alt: 'Four consequences of stigma: discrimination, exclusion, internalisation and the self-fulfilling prophecy. People also resist: social movements reclaim stigmatised identities, for example campaigns for disability rights or against caste discrimination, and individuals challenge labels in everyday interaction.',
    caption: 'Four consequences of stigma, and how people resist.' },
];
