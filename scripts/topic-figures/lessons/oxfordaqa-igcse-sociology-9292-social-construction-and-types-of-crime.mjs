// Figures for OxfordAQA International GCSE Sociology 9292, Social Construction and Types of Crime (3.2.2.4).
// All content is the lesson's own (crime v deviance, England and Wales changes, Cohen's moral panic, eight types of crime).
import { C, card, cardRow, finish, t, arrow, rect } from './oxfordaqa-igcse-sociology-9292-helpers.mjs';

export const slug = 'oxfordaqa-igcse-sociology-9292-social-construction-and-types-of-crime';

// ---------- 1. Crime and deviance ----------
function crimeDeviance() {
  const o = [];
  const cy = 260, r = 160, c1 = 330, c2 = 570;
  o.push(`<circle cx="${c1}" cy="${cy}" r="${r}" fill="${C.cream}" fill-opacity="0.85" stroke="${C.olive}" stroke-width="3.5"/>`);
  o.push(`<circle cx="${c2}" cy="${cy}" r="${r}" fill="${C.tealLight}" fill-opacity="0.85" stroke="${C.tealDark}" stroke-width="3.5"/>`);
  o.push(t(250, cy - 50, 'DEVIANCE', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  ['Breaks the norms of a', 'group or society.', 'May attract informal', 'sanctions such as', 'disapproval.'].forEach((l, i) => o.push(t(250, cy - 16 + i * 22, l, { size: 15, anchor: 'middle' })));
  o.push(t(650, cy - 50, 'CRIME', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  ['Breaks the criminal', 'law. Can be punished', 'by the state.'].forEach((l, i) => o.push(t(650, cy - 16 + i * 22, l, { size: 15, anchor: 'middle' })));
  o.push(t(450, cy - 6, 'Both:', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(450, cy + 16, 'they', { size: 14, anchor: 'middle' }));
  o.push(t(450, cy + 34, 'overlap', { size: 14, anchor: 'middle' }));
  const row = cardRow(50, cy + r + 24, 800, 24, [
    { title: 'Deviant but not criminal', body: 'Queue-jumping.', fill: C.cream, edge: C.olive },
    { title: 'Criminal but often not seen as deviant', body: 'Driving slightly over a speed limit: so common that many people do not see it as deviant.', fill: C.tealLight, edge: C.tealDark },
  ], { size: 14, tsize: 16 });
  o.push(row.svg);
  return finish('Crime and deviance are not the same', o.join(''), cy + r + 24 + row.h + 22, [
    'The two overlap but are not the same.',
    'Do not use crime and deviance as if they meant the same.',
  ]);
}

// ---------- 2. Social construction: change over time and between societies ----------
function timeline() {
  const o = [];
  const ly = 300;
  const xs = (yr) => 100 + ((yr - 1967) / 40) * 700;
  o.push(`<line x1="60" y1="${ly}" x2="840" y2="${ly}" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(t(60, 112, 'England and Wales (positions on the line are to scale)', { size: 15, weight: 700, fill: C.muted }));
  const above = [[1967, 'Sexual acts between men in private partly decriminalised', 50], [1991, 'Rape within marriage confirmed as a crime by the courts', 395]];
  const below = [[1967, 'Breathalyser introduced; drink-driving since strongly stigmatised', 50], [2007, 'Smoking in enclosed public places banned in England', 600]];
  const cw = 250;
  above.forEach(([yr, txt, x]) => {
    const c = card(x, 130, cw, String(yr), txt, { fill: C.tealLight, edge: C.tealDark, size: 13, tsize: 17, pad: 12, h: 118 });
    o.push(c.svg);
    o.push(`<line x1="${xs(yr)}" y1="248" x2="${xs(yr)}" y2="${ly}" stroke="${C.tealDark}" stroke-width="2.5"/>`);
  });
  below.forEach(([yr, txt, x]) => {
    const c = card(x, 352, cw, String(yr), txt, { fill: C.cream, edge: C.olive, size: 13, tsize: 17, pad: 12, h: 118 });
    o.push(c.svg);
    o.push(`<line x1="${xs(yr)}" y1="${ly}" x2="${xs(yr)}" y2="352" stroke="${C.olive}" stroke-width="2.5"/>`);
  });
  [1967, 1991, 2007].forEach((yr) => o.push(`<circle cx="${xs(yr)}" cy="${ly}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`));
  const b = card(50, 496, 800, 'Between societies', ['Alcohol is legal to buy in most countries but prohibited in some, such as Saudi Arabia.', 'Cannabis for recreational use was legalised nationally in Uruguay (2013) and Canada (2018), but remains a criminal offence in many other countries.'], { fill: '#dfe9f6', edge: C.blue, size: 14, tsize: 16 });
  o.push(b.svg);
  return finish('Crime is socially constructed', o.join(''), 496 + b.h + 22, [
    'The same act can be legal in one place and criminal in another,',
    'or acceptable in one period and condemned in a later one.',
  ]);
}

// ---------- 3. Moral panic ----------
function panic() {
  const o = [];
  const a = card(50, 100, 800, 'Cohen, Folk Devils and Moral Panics (1972)', 'Clashes between “mods” and “rockers” at English seaside resorts in 1964.', { fill: C.cream, edge: C.olive, size: 15, tsize: 17 });
  o.push(a.svg);
  const y1 = 100 + a.h + 34;
  o.push(arrow(450, 100 + a.h + 4, 450, y1 - 4, { w: 3 }));
  o.push(t(470, 100 + a.h + 24, 'the media', { size: 14, weight: 700, fill: C.muted }));
  const row = cardRow(50, y1, 800, 16, [
    { title: 'Exaggerate and distort', body: 'what had happened', fill: '#f3d9c8', edge: C.rust },
    { title: 'Predict', body: 'further trouble', fill: '#f3d9c8', edge: C.rust },
    { title: 'Symbolise', body: 'the groups’ clothes and scooters become symbols of a threat', fill: '#f3d9c8', edge: C.rust },
  ], { size: 14, tsize: 16 });
  o.push(row.svg);
  const y2 = y1 + row.h + 34;
  o.push(arrow(450, y1 + row.h + 4, 450, y2 - 4, { w: 3 }));
  const b = card(50, y2, 800, 'Public, police and courts respond with alarm', 'Cohen: a moral panic, with the targeted groups as folk devils.', { fill: C.tealLight, edge: C.tealDark, size: 15, tsize: 17 });
  o.push(b.svg);
  const y3 = y2 + b.h + 34;
  o.push(arrow(450, y2 + b.h + 4, 450, y3 - 4, { w: 3 }));
  const c = card(50, y3, 800, 'Deviancy amplification', 'The reaction itself made the deviance seem larger and more organised than it was, and could increase it.', { fill: '#dfe9f6', edge: C.blue, size: 15, tsize: 17 });
  o.push(c.svg);
  return finish('Cohen: how a moral panic builds', o.join(''), y3 + c.h + 24, [
    'Moral panics show social construction in action: society’s reaction',
    'shapes what is seen as a serious problem.',
  ]);
}

// ---------- 4. Eight types of crime ----------
function types() {
  const o = [];
  const data = [
    ['Violent', 'Force or the threat of force against a person.', 'Assault, robbery, murder'],
    ['Property', 'Taking or damaging property without force against a person.', 'Burglary, theft, vandalism'],
    ['Cybercrime', 'Crime using computers or the internet.', 'Hacking, online fraud, phishing, ransomware, online harassment'],
    ['White-collar', 'By people of high status in the course of their work (Sutherland, 1939).', 'Embezzlement, insider trading, fraudulent expense claims'],
    ['Corporate', 'By or for a company, to benefit the organisation.', 'Price fixing, breaking safety laws, unsafe products, illegal pollution'],
    ['State', 'Committed by governments or their agencies.', 'Genocide, torture, war crimes, corruption'],
    ['Green', 'Crime that harms the environment.', 'Illegal logging, wildlife trafficking, illegal dumping of waste'],
    ['“Victimless”', 'No obvious direct victim (a disputed label).', 'Illegal drug use, illegal gambling'],
  ];
  const cols = [['#f3d9c8', C.rust], ['#f3d9c8', C.rust], ['#dfe9f6', C.blue], ['#dfe9f6', C.blue], ['#dfe9f6', C.blue], [C.cream, C.olive], [C.tealLight, C.tealDark], [C.tealLight, C.tealDark]];
  let y = 100;
  for (let r = 0; r < 2; r++) {
    const row = cardRow(50, y, 800, 12, data.slice(r * 4, r * 4 + 4).map(([a, b, c], i) => ({ title: a, body: [b, c], fill: cols[r * 4 + i][0], edge: cols[r * 4 + i][1] })), { size: 12, tsize: 17, pad: 11 });
    o.push(row.svg);
    y += row.h + 14;
  }
  return finish('The eight types of crime', o.join(''), y + 6, [
    'White-collar crime benefits the individual; corporate crime benefits the organisation.',
    'Do not treat “victimless” crime as obviously harmless: critics say it can harm families.',
  ]);
}

export const figures = [
  { name: '01-crime-and-deviance', after: '## Crime and deviance', svg: crimeDeviance(),
    alt: 'Two overlapping circles. Deviance breaks the norms of a group or society and may attract informal sanctions such as disapproval. Crime breaks the criminal law and can be punished by the state. Queue-jumping is deviant but not criminal; driving slightly over a speed limit is so common that many people do not see it as deviant.',
    caption: 'Crime and deviance overlap but are not the same.' },
  { name: '02-social-construction-evidence', after: '### Changes over time', svg: timeline(),
    alt: 'Timeline of changes in England and Wales: sexual acts between men in private partly decriminalised and the breathalyser introduced in 1967, rape within marriage confirmed as a crime in 1991, and smoking in enclosed public places banned in England in 2007. Below, differences between societies: alcohol prohibited in some countries such as Saudi Arabia, and cannabis legalised nationally in Uruguay in 2013 and Canada in 2018.',
    caption: 'Crime is socially constructed: it changes over time and differs between societies.' },
  { name: '03-moral-panic', after: '### Labelling and moral panics', svg: panic(),
    alt: 'Cohen studied clashes between mods and rockers at English seaside resorts in 1964. The media exaggerated and distorted events, predicted further trouble and made the groups\' clothes and scooters symbols of a threat. The public, police and courts responded with alarm, a moral panic, and the reaction made the deviance seem larger and more organised, called deviancy amplification.',
    caption: 'Cohen: exaggeration, prediction and symbolisation lead to a moral panic and deviancy amplification.' },
  { name: '04-eight-types-of-crime', after: '## The eight types of crime', svg: types(),
    alt: 'Eight types of crime with definitions and examples: violent, property, cybercrime, white-collar, corporate, state, green or environmental, and so-called victimless crime.',
    caption: 'The eight types of crime in the specification, with examples.' },
];
