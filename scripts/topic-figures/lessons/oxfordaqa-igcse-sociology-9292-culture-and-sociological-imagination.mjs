// Figures for OxfordAQA International GCSE Sociology 9292, Culture and the Sociological Imagination (3.2.2.1).
// All content is the lesson's own: respect for elders, status and role, subcultures, Mills' unemployment example.
import { C, W, card, cardRow, finish, t, arrow, rect } from './oxfordaqa-igcse-sociology-9292-helpers.mjs';

export const slug = 'oxfordaqa-igcse-sociology-9292-culture-and-sociological-imagination';

// ---------- 1. One value, several norms ----------
function valuesNorms() {
  const o = [];
  const v = card(230, 100, 440, 'VALUE: respect for elders', 'A broad, shared belief about what is good, important or desirable.', { fill: C.cream, edge: C.olive, center: true });
  o.push(v.svg);
  const y0 = 100 + v.h;
  const row = cardRow(50, y0 + 84, 800, 24, [
    { title: 'Norm', body: 'Stand when elders enter the room' },
    { title: 'Norm', body: 'Use a special form of address' },
    { title: 'Norm', body: 'Care for elders at home' },
  ], { fill: C.tealLight, edge: C.tealDark, center: true });
  const cw3 = (800 - 48) / 3;
  [0, 1, 2].forEach((i) => o.push(arrow(450 + (i - 1) * 100, y0 + 4, 50 + cw3 / 2 + i * (cw3 + 24), y0 + 80, { color: C.tealDark, marker: 'ahT', w: 3 })));
  o.push(row.svg);
  const y = y0 + 84 + row.h + 30;
  return finish('One value, several norms', o.join(''), y, [
    'Values are broad beliefs; norms are the specific, expected rules of behaviour.',
    'Other norms: removing shoes before entering a home, queueing, greeting elders first.',
    ['A single value can produce different norms in different societies.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Status and role ----------
function statusRole() {
  const o = [];
  const sBody = 'A position in a social group or society, such as daughter, teacher, prefect or chief.';
  const rBody = 'The set of behaviours expected of someone with that status. A teacher is expected to be fair, prepared and in control.';
  const H = Math.max(card(50, 100, 330, 'STATUS', sBody).h, card(520, 100, 330, 'ROLE', rBody).h);
  o.push(card(50, 100, 330, 'STATUS', sBody, { fill: C.cream, edge: C.olive, h: H }).svg);
  o.push(card(520, 100, 330, 'ROLE', rBody, { fill: C.tealLight, edge: C.tealDark, h: H }).svg);
  o.push(arrow(388, 100 + H / 2, 512, 100 + H / 2, { w: 3.5 }));
  o.push(t(450, 100 + H / 2 - 12, 'expected', { size: 14, weight: 700, anchor: 'middle', fill: C.muted }));
  const y1 = 100 + H + 28;
  const row = cardRow(50, y1, 800, 24, [
    { title: 'Ascribed status', body: 'Given at birth: sex, caste, a royal title.', fill: '#dfe9f6', edge: C.blue },
    { title: 'Achieved status', body: 'Earned through effort: a qualification, a job, a sporting title.', fill: '#dfe9f6', edge: C.blue },
  ]);
  o.push(row.svg);
  const y2 = y1 + row.h + 24;
  const rc = card(50, y2, 800, 'Role conflict', 'The demands of two roles clash: a working parent whose child is ill on the day of an important meeting.', { fill: '#f3d9c8', edge: C.rust });
  o.push(rc.svg);
  return finish('Status, role and role conflict', o.join(''), y2 + rc.h + 28, [
    'Status is a position; a role is the behaviour expected of that position.',
    'Do not define status as wealth or popularity, and do not mix up role and status.',
  ]);
}

// ---------- 3. Subcultures within the wider culture ----------
function subcultures() {
  const o = [];
  const ex = card(540, 160, 290, 'Examples in the lesson', ['Youth subcultures built around music and style', 'Occupational groups', 'Religious communities'], { fill: '#ffffff', edge: C.panelEdge, tfill: C.ink });
  const eth = card(540, 160 + ex.h + 14, 290, 'Ethnic groups', 'Keep a distinct language, religion, food, festivals and family norms, while taking part in school and work. Some combine both: hybrid identities.', { fill: '#ffffff', edge: C.panelEdge, tfill: C.ink, size: 14 });
  const BH = Math.max(330, 160 + ex.h + 14 + eth.h + 24 - 100);
  o.push(rect(50, 100, 800, BH, C.tealLight, C.tealDark, 3.5, 24));
  o.push(t(76, 134, 'Wider (mainstream) culture of the society', { size: 19, weight: 700, fill: C.tealDark }));
  const d = Math.round((BH - 330) / 2);
  o.push(`<ellipse cx="300" cy="${285 + d}" rx="190" ry="115" fill="${C.cream}" stroke="${C.olive}" stroke-width="3.5"/>`);
  o.push(t(300, 245 + d, 'SUBCULTURE', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(300, 275 + d, 'Shares some norms and values', { size: 15, anchor: 'middle' }));
  o.push(t(300, 296 + d, 'that differ from the mainstream,', { size: 15, anchor: 'middle' }));
  o.push(t(300, 317 + d, 'while still sharing much of', { size: 15, anchor: 'middle' }));
  o.push(t(300, 338 + d, 'the wider culture.', { size: 15, anchor: 'middle' }));
  o.push(ex.svg);
  o.push(eth.svg);
  return finish('A subculture sits inside the wider culture', o.join(''), 100 + BH + 30, [
    'A subculture is not completely separate from the wider culture: a common mistake.',
    'In a multicultural society several ethnic groups live side by side.',
  ]);
}

// ---------- 4. Personal troubles and public issues ----------
function troublesIssues() {
  const o = [];
  o.push(rect(50, 100, 800, 70, C.cream, C.olive, 3.5, 16));
  o.push(t(450, 128, 'Mills: the sociological imagination', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(450, 154, 'connects individual lives (biography) to the society and period they are lived in (history)', { size: 15, anchor: 'middle' }));
  const lb = ['One person in a large city is out of work.', 'Explained by their skills or luck, within their immediate surroundings.'];
  const rb = ['Millions are out of work across a country.', 'Cannot be explained by millions of individual failings: it is rooted in the economy and needs a collective response.'];
  const H = Math.max(card(50, 200, 385, 'PERSONAL TROUBLE', lb).h, card(465, 200, 385, 'PUBLIC ISSUE', rb).h);
  o.push(card(50, 200, 385, 'PERSONAL TROUBLE', lb, { fill: '#dfe9f6', edge: C.blue, h: H }).svg);
  o.push(card(465, 200, 385, 'PUBLIC ISSUE', rb, { fill: '#f3d9c8', edge: C.rust, h: H }).svg);
  const y = 200 + H + 26;
  const t2 = card(50, y, 800, 'Same move, other topics', 'A student leaves school early: lack of motivation (trouble) or poverty, child labour, distance to schools, gender norms (issue).', { fill: '#ffffff', edge: C.panelEdge, tfill: C.ink });
  o.push(t2.svg);
  return finish('Personal troubles and public issues', o.join(''), y + t2.h + 24, [
    'Personal trouble: affects an individual and has an individual-level explanation.',
    'Public issue: affects many people and arises from the structure of society.',
    ['Always use the troubles/issues distinction, not the phrase alone.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-values-and-norms', after: '### Values and norms', svg: valuesNorms(),
    alt: 'A value, respect for elders, is shown put into practice as three different norms: standing when elders enter, using a special form of address, and caring for elders at home. Values are broad beliefs; norms are specific expected rules, and one value can produce different norms in different societies.',
    caption: 'One value can be put into practice through different norms.' },
  { name: '02-status-role-conflict', after: '### Status and roles', svg: statusRole(),
    alt: 'A status is a position such as daughter, teacher, prefect or chief, and a role is the set of behaviours expected of it. Ascribed status is given at birth, such as sex, caste or a royal title; achieved status is earned, such as a qualification, job or sporting title. Role conflict is when two roles clash, such as a working parent with an ill child on the day of an important meeting.',
    caption: 'Status is the position; the role is the behaviour expected of it.' },
  { name: '03-subculture-in-wider-culture', after: '### Subcultures', svg: subcultures(),
    alt: 'A smaller oval labelled subculture sits inside a larger box labelled the wider culture of the society, showing that a subculture shares some different norms and values but still shares much of the wider culture. Examples are youth subcultures, occupational groups and religious communities; ethnic groups may keep distinct language, religion and food while taking part in school and work, creating hybrid identities.',
    caption: 'A subculture differs in some norms but is not separate from the wider culture.' },
  { name: '04-troubles-and-issues', after: '### Applying the idea', svg: troublesIssues(),
    alt: 'Mills distinguished personal troubles from public issues. One person out of work in a large city may be a personal trouble explained by their skills or luck; millions out of work across a country is a public issue rooted in the economy that needs a collective response. A student leaving school early can be seen either way.',
    caption: 'The sociological imagination links personal troubles to public issues.' },
];
