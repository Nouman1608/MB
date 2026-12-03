// Figures for OxfordAQA International GCSE Sociology 9292, Patterns of Offending and Victimisation (3.2.2.4).
// All content is the lesson's own (descriptions of patterns and named explanations). No statistics are shown;
// the age-crime curve is an illustrative shape only.
import { C, card, cardRow, finish, t, arrow, rect } from './oxfordaqa-igcse-sociology-9292-helpers.mjs';
import { line } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-sociology-9292-patterns-of-offending-and-victimisation';

// ---------- 1. Gender ----------
function gender() {
  const o = [];
  const top = cardRow(50, 100, 800, 24, [
    { title: 'OFFENDING PATTERN', fill: C.cream, edge: C.olive, body: ['In almost every society men are the large majority of recorded offenders and prisoners, especially for violent crime.', 'Women’s recorded offending is lower, more often property offences such as shoplifting.'] },
    { title: 'VICTIMISATION PATTERN', fill: '#f3d9c8', edge: C.rust, body: ['Women: far more likely to be victims of domestic abuse and sexual violence, much of it hidden from official statistics.', 'Men: more often victims of violence in public and by strangers.'] },
  ], { size: 14, tsize: 17 });
  o.push(top.svg);
  const y = 100 + top.h + 20;
  o.push(t(50, y + 16, 'Explanations of the offending pattern', { size: 18, weight: 700 }));
  const r1 = cardRow(50, y + 30, 800, 18, [
    { title: 'Socialisation and masculinity', body: 'Connell: hegemonic masculinity, the dominant ideal of being a man; some men use violence to prove status.', fill: C.tealLight, edge: C.tealDark },
    { title: 'Social control of women', body: 'Heidensohn (1985): women are controlled more closely at home, in public and at work, leaving fewer opportunities to offend.', fill: C.tealLight, edge: C.tealDark },
  ], { size: 14, tsize: 16 });
  o.push(r1.svg);
  const y2 = y + 30 + r1.h + 18;
  const r2 = cardRow(50, y2, 800, 18, [
    { title: 'Chivalry thesis', body: 'Pollak (1950): a male-dominated justice system treats women more leniently. Critics: double deviance, punished for the crime and for being “unfeminine”.', fill: '#dfe9f6', edge: C.blue },
    { title: 'Liberation thesis', body: 'Adler (1975): as women gained more freedom, their offending would rise. This is disputed.', fill: '#dfe9f6', edge: C.blue },
  ], { size: 14, tsize: 16 });
  o.push(r2.svg);
  return finish('Gender: patterns and explanations', o.join(''), y2 + r2.h + 24, [
    'Describe a pattern, then explain it with a named sociologist.',
    'Remember victimisation: it is half of the specification statement.',
  ]);
}

// ---------- 2. Social class ----------
function social() {
  const o = [];
  const top = card(50, 100, 800, 'OFFENDING PATTERN', 'Working-class people, especially young men from poorer areas, are over-represented in official statistics for street and property crime. Crimes of the middle and upper classes, such as white-collar and corporate crime, are under-recorded.', { fill: C.cream, edge: C.olive, size: 15 });
  o.push(top.svg);
  const y = 100 + top.h + 18;
  const r1 = cardRow(50, y, 800, 16, [
    { title: 'Strain theory', body: 'Merton (1938): society encourages everyone to pursue goals such as wealth, but not all have legitimate means. Innovation: illegal means to reach approved goals.', fill: C.tealLight, edge: C.tealDark },
    { title: 'Subcultural theory', body: 'Albert Cohen (1955): working-class boys who fail at school feel status frustration and form subcultures that reward delinquency.', fill: C.tealLight, edge: C.tealDark },
    { title: 'Social bonds', body: 'Hirschi (1969): strong attachments, commitments and involvement in conventional life mean more to lose, so less offending.', fill: C.tealLight, edge: C.tealDark },
  ], { size: 13, tsize: 16, pad: 12 });
  o.push(r1.svg);
  const y2 = y + r1.h + 16;
  const r2 = cardRow(50, y2, 800, 16, [
    { title: 'Marxist view', body: 'Laws and policing focus on working-class crime; crimes of the powerful are less often detected or prosecuted.', fill: '#f3d9c8', edge: C.rust },
    { title: 'Labelling', body: 'Cicourel (1968): police and juvenile justice officers held a picture of the “typical delinquent” that matched working-class youths, who were more likely to be defined as delinquent.', fill: '#f3d9c8', edge: C.rust },
  ], { size: 13, tsize: 16, pad: 12 });
  o.push(r2.svg);
  return finish('Social class: patterns and explanations', o.join(''), y2 + r2.h + 24, [
    'Victimisation: people in poorer areas are more likely to be victims of burglary',
    'and violence, while having fewer resources to protect themselves.',
  ]);
}

// ---------- 3. Age ----------
function age() {
  const o = [];
  const x0 = 80, y0 = 360, w = 360, h = 220;
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(x0 + w, y0 + 34, 'Age', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 10, y0 - h - 14, 'Recorded offending', { size: 17, weight: 700 }));
  const px = x0 + 130, py = y0 - 170;
  o.push(`<path d="M${x0 + 6},${y0 - 40} C${x0 + 60},${y0 - 40} ${px - 40},${py} ${px},${py} C${px + 60},${py} ${px + 90},${y0 - 80} ${x0 + w - 20},${y0 - 55}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/>`);
  o.push(`<line x1="${px}" y1="${py + 6}" x2="${px}" y2="${y0}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(t(px, y0 + 24, 'late teens and early twenties', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(t(px + 14, py - 12, 'peak', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(x0 + w / 2, y0 + 56, 'Illustrative shape only, not data: the age-crime curve', { size: 14, anchor: 'middle', fill: C.muted }));
  const cx = 500;
  let y = 108;
  [
    ['Peer groups and status', 'Young people spend more time with peers and may seek status through risk-taking.'],
    ['Less to lose', 'Following Hirschi, young people have fewer commitments (jobs, mortgages, children); as these grow, offending tends to fall.'],
    ['Visibility and policing', 'Young people spend more time in public and attract more police attention; moral panics (Stanley Cohen) often focus on youth.'],
  ].forEach(([a, b]) => { const c = card(cx, y, 350, a, b, { fill: C.tealLight, edge: C.tealDark, size: 14, tsize: 16, pad: 14 }); o.push(c.svg); y += c.h + 12; });
  return finish('Age: the age-crime curve', o.join(''), Math.max(440, y + 8), [
    'Victimisation: young people are also more likely to be victims of violent crime.',
    'Older people are less often victims of most crimes but may be targeted by fraud and scams.',
  ]);
}

// ---------- 4. Ethnicity ----------
function ethnicity() {
  const o = [];
  const top = card(50, 100, 800, 'OFFENDING AND CRIMINAL JUSTICE PATTERN', ['In some societies, certain minority ethnic groups are over-represented in stop and search, arrests and prison populations relative to their share of the population.', 'England and Wales: Black people have been more likely than white people to be stopped and searched; minority ethnic groups are over-represented in prison. The Lammy Review (2017) examined this.'], { fill: C.cream, edge: C.olive, size: 14, tsize: 17 });
  o.push(top.svg);
  const y = 100 + top.h + 14;
  o.push(arrow(450, y, 450, y + 30, { w: 3 }));
  o.push(t(470, y + 22, 'explained by', { size: 15, weight: 700, fill: C.muted }));
  const r = cardRow(50, y + 38, 800, 14, [
    { title: 'Institutional racism', body: 'Macpherson Report (1999), on the police investigation of the racist murder of Stephen Lawrence (1993): the Metropolitan Police was institutionally racist.', fill: '#f3d9c8', edge: C.rust },
    { title: 'Stereotyping and moral panics', body: 'Hall and colleagues, Policing the Crisis (1978): a 1970s panic about “mugging” linked street crime to young Black men. Gilroy: a “myth of black criminality”.', fill: '#f3d9c8', edge: C.rust },
    { title: 'Socio-economic disadvantage', body: 'Higher rates of poverty and unemployment for some minority groups link ethnicity to class-based explanations.', fill: '#f3d9c8', edge: C.rust },
    { title: 'Marginalisation', body: 'Groups that feel excluded from mainstream society may be more likely to come into conflict with the police.', fill: '#f3d9c8', edge: C.rust },
  ], { size: 12, tsize: 15, pad: 10 });
  o.push(r.svg);
  return finish('Ethnicity: patterns and explanations', o.join(''), y + 38 + r.h + 24, [
    'Analyse policing, disadvantage and labelling, not any group as naturally more criminal.',
    'Victimisation: minority ethnic groups are more likely to experience racially motivated crime,',
    'which may be under-reported where trust in the police is low.',
  ]);
}

export const figures = [
  { name: '01-gender-patterns', after: '## Gender', svg: gender(),
    alt: 'Gender patterns. Offending: men are the large majority of recorded offenders and prisoners; women offend less and more often commit property offences. Victimisation: women are far more likely to suffer domestic abuse and sexual violence; men more often suffer public violence by strangers. Explanations: Connell on hegemonic masculinity, Heidensohn on the social control of women, Pollak on the chivalry thesis with the double deviance criticism, and Adler on the disputed liberation thesis.',
    caption: 'Gender: the offending and victimisation patterns, and four named explanations.' },
  { name: '02-social-class-explanations', after: '## Social class', svg: social(),
    alt: 'Social class and offending. Working-class people are over-represented in official statistics for street and property crime, while white-collar and corporate crime are under-recorded. Explanations: Merton on strain and innovation, Albert Cohen on status frustration and subcultures, Hirschi on social bonds, the Marxist view of selective policing, and Cicourel on labelling.',
    caption: 'Social class: five explanations of the pattern in official statistics.' },
  { name: '03-age-crime-curve', after: '## Age', svg: age(),
    alt: 'An illustrative curve, not real data, of recorded offending by age: it rises to a peak in the late teens and early twenties then falls with age. Three explanations: peer groups and status, less to lose as commitments grow, and visibility and policing, including moral panics focused on youth.',
    caption: 'The age-crime curve: highest in the late teens and early twenties (illustrative shape).' },
  { name: '04-ethnicity-explanations', after: '## Ethnicity', svg: ethnicity(),
    alt: 'Over-representation of some minority ethnic groups in stop and search, arrests and prison is explained by institutional racism (the Macpherson Report 1999), stereotyping and moral panics (Hall and colleagues 1978, Gilroy), socio-economic disadvantage and marginalisation.',
    caption: 'Ethnicity: the criminal justice pattern and four explanations.' },
];
