// Figures for OxfordAQA International GCSE Sociology 9292, Global Education (3.1.2.5).
// All content is the lesson's own (UNESCO literacy definition, poverty at three levels, gender and other inequalities, digital divide).
import { C, card, cardRow, finish, t, arrow } from './oxfordaqa-igcse-sociology-9292-helpers.mjs';

export const slug = 'oxfordaqa-igcse-sociology-9292-global-education';

// ---------- 1. Literacy ----------
function literacy() {
  const o = [];
  const a = card(50, 100, 800, 'Literacy (UNESCO)', 'Able to read and write, with understanding, a short simple statement about everyday life. The adult literacy rate is the percentage of people aged 15 and over who meet this definition.', { fill: C.cream, edge: C.olive, size: 16 });
  o.push(a.svg);
  const y1 = 100 + a.h + 20;
  const row = cardRow(50, y1, 800, 24, [
    { title: 'Global patterns', fill: C.tealLight, edge: C.tealDark, body: ['Close to universal in many high-income countries.', 'Lowest in parts of sub-Saharan Africa and South Asia.'] },
    { title: 'Within countries', fill: '#dfe9f6', edge: C.blue, body: ['Usually lower in rural areas, among older people and among poorer groups.', 'Women make up the majority of adults who lack basic literacy.'] },
  ], { size: 15 });
  o.push(row.svg);
  const y2 = y1 + row.h + 20;
  o.push(t(50, y2 + 18, 'When comparing countries, check:', { size: 18, weight: 700 }));
  const chips = cardRow(50, y2 + 34, 800, 14, [
    { title: 'Age group', body: 'Adults 15+, or young people 15–24', fill: '#ffffff', edge: C.panelEdge, tfill: C.ink },
    { title: 'Gender gap', body: 'Male and female rates, and the size of the gap', fill: '#ffffff', edge: C.panelEdge, tfill: C.ink },
    { title: 'Change over time', body: 'Youth literacy is often higher where schooling has recently expanded', fill: '#ffffff', edge: C.panelEdge, tfill: C.ink },
    { title: 'Measurement', body: 'Self-report in a census, or a test', fill: '#ffffff', edge: C.panelEdge, tfill: C.ink },
  ], { size: 13, tsize: 16, pad: 12 });
  o.push(chips.svg);
  return finish('Literacy rates: definition and comparison', o.join(''), y2 + 34 + chips.h + 24, [
    'Measuring literacy differently affects how far countries can be compared.',
    'Freire: learning to read should build critical consciousness, not only repeat words.',
  ]);
}

// ---------- 2. Poverty at three levels ----------
function poverty() {
  const o = [];
  o.push(card(300, 100, 300, 'POVERTY', '', { fill: C.cream, edge: C.olive, center: true, h: 48, tsize: 22 }).svg);
  const row = cardRow(50, 190, 800, 20, [
    { title: 'FAMILY', fill: '#dfe9f6', edge: C.blue, body: ['Children may work to support the household', 'Fees, uniforms and books may be unaffordable', 'Hunger and illness reduce concentration and attendance', 'No light or quiet space for homework'] },
    { title: 'SCHOOL', fill: C.tealLight, edge: C.tealDark, body: ['Large classes', 'Few trained teachers', 'Shortages of textbooks', 'Poor buildings, sometimes without electricity or toilets'] },
    { title: 'COUNTRY', fill: '#f3d9c8', edge: C.rust, body: ['Low tax revenue or high debt means less spending on education', 'Conflict and displacement close schools'] },
  ], { size: 14, tsize: 19 });
  [0, 1, 2].forEach((i) => o.push(arrow(450 + (i - 1) * 110, 150, 50 + (800 - 40) / 6 + i * ((800 - 40) / 3 + 20), 186, { w: 3 })));
  o.push(row.svg);
  return finish('Poverty and education at three levels', o.join(''), 190 + row.h + 30, [
    'These effects connect to the material explanations of attainment in 3.1.2.4,',
    'now applied between countries rather than within one.',
    ['Explain how each effect reduces access to education.', { fill: C.tealDark }],
  ]);
}

// ---------- 3. Gender and other inequalities ----------
function inequalities() {
  const o = [];
  const row = cardRow(50, 100, 800, 24, [
    { title: 'GENDER: why some girls have less access', fill: '#f3d9c8', edge: C.rust, body: ['Domestic work or care for siblings', 'Early marriage', 'Families with limited money prioritising sons', 'Safety concerns on the journey to school', 'No separate toilets or sanitary facilities', 'Laws or policies restricting girls’ schooling'] },
    { title: 'OTHER INEQUALITIES', fill: C.tealLight, edge: C.tealDark, body: ['Disability: inaccessible buildings, stigma', 'Rural location: distance, fewer secondary schools', 'Ethnicity, caste and language: discrimination', 'Refugees and conflict: missed years of schooling', 'Social class: private schooling or tuition'] },
  ], { size: 14, tsize: 17 });
  o.push(row.svg);
  const y = 100 + row.h + 20;
  const b = card(50, y, 800, 'Inequalities intersect', 'A girl with a disability in a poor rural area faces several barriers at once.', { fill: C.cream, edge: C.olive, size: 16 });
  o.push(b.svg);
  return finish('Gender and other inequalities in access', o.join(''), y + b.h + 24, [
    'The pattern is not the same everywhere: in some societies boys leave school early',
    'to earn money, and in many higher-income countries girls outperform boys.',
  ]);
}

// ---------- 4. Digital divide ----------
function digital() {
  const o = [];
  o.push(t(450, 128, 'The digital divide: what a child needs for digital education', { size: 18, weight: 700, anchor: 'middle' }));
  const row = cardRow(50, 148, 800, 14, [
    { title: 'Devices', body: 'A computer or phone each, or shared', fill: C.tealLight, edge: C.tealDark },
    { title: 'Connection', body: 'Internet access and cost; mobile signal in rural areas', fill: C.tealLight, edge: C.tealDark },
    { title: 'Electricity', body: 'Without a reliable supply, devices cannot be used', fill: C.tealLight, edge: C.tealDark },
    { title: 'Skills and support', body: 'Parents’ ability to help; teachers’ training in online teaching', fill: C.tealLight, edge: C.tealDark },
  ], { size: 14, tsize: 17, pad: 12 });
  o.push(row.svg);
  const y = 148 + row.h + 20;
  o.push(arrow(450, y, 450, y + 40, { w: 3.5 }));
  const c = card(150, y + 46, 600, 'COVID-19 school closures, 2020', ['Children with devices and internet at home could continue learning.', 'Many without them could not, widening existing gaps within and between countries.'], { fill: '#f3d9c8', edge: C.rust, size: 15, center: true });
  o.push(c.svg);
  return finish('The digital divide in education', o.join(''), y + 46 + c.h + 26, [
    'The divide is more than “no internet”: devices, electricity and skills all matter.',
    'Online learning can widen access, but only where the divide has been addressed.',
  ]);
}

export const figures = [
  { name: '01-literacy-rates', after: '## Literacy rates', svg: literacy(),
    alt: 'The UNESCO definition of literacy, and the adult literacy rate as the percentage of people aged 15 and over who are literate. Global patterns: close to universal in many high-income countries and lowest in parts of sub-Saharan Africa and South Asia; within countries lower in rural areas, among older people and poorer groups, with women the majority of adults lacking basic literacy. Four checks when comparing countries: age group, gender gap, change over time and how literacy was measured.',
    caption: 'What literacy means and what to check when comparing countries.' },
  { name: '02-poverty-three-levels', after: '## Effects of poverty on schools and education', svg: poverty(),
    alt: 'Poverty affects education at three levels. Family: children may work, fees and books are unaffordable, hunger and illness reduce attendance, and there is no quiet space for homework. School: large classes, few trained teachers, textbook shortages and poor buildings. Country: low tax revenue or high debt means less spending, and conflict and displacement close schools.',
    caption: 'Poverty affects the family, the school and the country.' },
  { name: '03-gender-and-other-inequalities', after: '## Gender and other inequalities in access', svg: inequalities(),
    alt: 'Two lists. Gender: reasons some girls have less access include domestic work, early marriage, families prioritising sons, safety concerns, lack of separate toilets and restrictive laws. Other inequalities: disability, rural location, ethnicity, caste and language, refugees and conflict, and social class. These intersect, so a girl with a disability in a poor rural area faces several barriers at once.',
    caption: 'Gender and other inequalities intersect.' },
  { name: '04-digital-divide', after: '## Inequalities in access to digital education', svg: digital(),
    alt: 'The digital divide in education involves four things: devices, connection, electricity, and skills and support. During the COVID-19 school closures of 2020, children with devices and internet at home could continue learning while many without could not, widening gaps within and between countries.',
    caption: 'The digital divide: devices, connection, electricity and skills.' },
];
