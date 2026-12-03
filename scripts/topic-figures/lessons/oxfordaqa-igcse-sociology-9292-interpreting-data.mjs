// Figures for OxfordAQA International GCSE Sociology 9292, Interpreting Data (3.1.3.4).
// All numbers are the lesson's own invented data: internet access X 20 -> 60 and Y 70 -> 91; thefts Town A 1,200 / 40,000
// and Town B 900 / 20,000; incomes 200, 250, 300, 350, 2,000 (mean 620, median 300); youth club field notes (Item C).
import { C, card, cardRow, finish, t, arrow, rect } from './oxfordaqa-igcse-sociology-9292-helpers.mjs';
import { line, dash } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-sociology-9292-interpreting-data';

// ---------- 1. Percentage points and percentage change ----------
function points() {
  const o = [];
  o.push(t(50, 118, 'Households with internet access (%), invented data', { size: 17, weight: 700 }));
  const base = 400, sc = 2.4, x0 = 70;
  o.push(line(x0 - 10, base, x0 + 400, base, C.ink, 3));
  const groups = [['Country X', 20, 60, 100], ['Country Y', 70, 91, 270]];
  groups.forEach(([n, a, b, gx]) => {
    o.push(rect(gx, base - a * sc, 60, a * sc, C.tealLight, C.tealDark, 3, 3));
    o.push(rect(gx + 70, base - b * sc, 60, b * sc, C.teal, C.tealDark, 3, 3));
    o.push(t(gx + 30, base - a * sc - 8, a + '%', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(gx + 100, base - b * sc - 8, b + '%', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(gx + 30, base + 22, '2010', { size: 14, anchor: 'middle' }));
    o.push(t(gx + 100, base + 22, '2020', { size: 14, anchor: 'middle' }));
    o.push(t(gx + 65, base + 48, n, { size: 17, weight: 700, anchor: 'middle' }));
  });
  const cx = 500, cw = 350;
  const x = card(cx, 130, cw, 'Country X: 20% to 60%', ['Rise: 40 percentage points', 'Percentage change: (60 − 20) ÷ 20 × 100 = 200%'], { fill: '#dfe9f6', edge: C.blue, size: 15 });
  o.push(x.svg);
  const y = card(cx, 130 + x.h + 18, cw, 'Country Y: 70% to 91%', ['Rise: 21 percentage points', 'Percentage change: 21 ÷ 70 × 100 = 30%'], { fill: '#f3d9c8', edge: C.rust, size: 15 });
  o.push(y.svg);
  return finish('Percentage points or percentage change?', o.join(''), 470, [
    'A percentage-point change is the simple difference between two percentages.',
    'A percentage change compares the change with the starting figure.',
    ['Both statements are correct: use the term the question asks for.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Raw numbers and rates ----------
function rates() {
  const o = [];
  const hbar = (x, y, w, h, label, val, fill, edge) =>
    rect(x, y, w, h, fill, edge, 3, 3) + t(x + w + 10, y + h / 2 + 7, label, { size: 19, weight: 700, fill: edge }) + t(x - 10, y + h / 2 + 7, val, { size: 17, weight: 700, anchor: 'end' });
  o.push(t(50, 124, 'Raw numbers: recorded thefts', { size: 18, weight: 700 }));
  o.push(hbar(140, 142, 240, 46, '1,200', 'Town A', C.tealLight, C.tealDark));
  o.push(hbar(140, 200, 180, 46, '900', 'Town B', C.cream, C.olive));
  o.push(t(50, 286, 'Populations: Town A 40,000, Town B 20,000', { size: 15, fill: C.muted }));
  o.push(t(480, 124, 'Rate per 1,000 people', { size: 18, weight: 700 }));
  o.push(hbar(570, 142, 180, 46, '30', 'Town A', C.tealLight, C.tealDark));
  o.push(hbar(570, 200, 270, 46, '45', 'Town B', C.cream, C.olive));
  o.push(arrow(410, 232, 465, 232, { w: 3.5 }));
  o.push(t(437, 220, 'per 1,000', { size: 13, weight: 700, anchor: 'middle', fill: C.muted }));
  const a = card(50, 306, 390, 'Town A', '1,200 ÷ 40,000 × 1,000 = 30', { fill: '#ffffff', edge: C.tealDark, size: 16 });
  const b = card(460, 306, 390, 'Town B', '900 ÷ 20,000 × 1,000 = 45', { fill: '#ffffff', edge: C.olive, size: 16, h: a.h });
  o.push(a.svg, b.svg);
  return finish('Raw numbers can mislead', o.join(''), 306 + a.h + 24, [
    'Town A has more thefts, but relative to its population Town B has the higher rate.',
    'Rate per 1,000 = number ÷ population × 1,000.',
    ['Data in this figure is invented for the guide.', { fill: C.muted }],
  ]);
}

// ---------- 3. Mean and median ----------
function averages() {
  const o = [];
  o.push(t(50, 118, 'Weekly incomes (invented): 200, 250, 300, 350 and 2,000', { size: 17, weight: 700 }));
  const base = 390, sc = 0.13, x0 = 110;
  o.push(line(x0 - 20, base, 840, base, C.ink, 3));
  const vals = [200, 250, 300, 350, 2000];
  vals.forEach((v, i) => {
    const x = x0 + i * 110;
    const big = v === 2000;
    o.push(rect(x, base - v * sc, 70, v * sc, big ? '#f3d9c8' : C.tealLight, big ? C.rust : C.tealDark, 3, 3));
    o.push(t(x + 35, base + 26, v.toLocaleString('en-GB'), { size: 17, weight: 700, anchor: 'middle', fill: big ? C.rust : C.tealDark }));
  });
  const my = base - 620 * sc, dy = base - 300 * sc;
  o.push(dash(x0 - 20, my, 840, my, C.olive, 3));
  o.push(t(836, my - 8, 'mean 620', { size: 16, weight: 700, anchor: 'end', fill: C.olive }));
  o.push(dash(x0 - 20, dy, 840, dy, C.blue, 3));
  o.push(t(836, dy + 22, 'median 300', { size: 16, weight: 700, anchor: 'end', fill: C.blue }));
  return finish('Mean or median?', o.join(''), 440, [
    'Mean: 3,100 ÷ 5 = 620.   Median (middle value in order): 300.',
    'One very high income pulls the mean up, so the median is the better picture of a typical person.',
  ]);
}

// ---------- 4. Qualitative extract ----------
function qualitative() {
  const o = [];
  const ex = card(50, 100, 330, 'Item C: field notes (invented)', ['“Two girls ask to play and are told ‘after this game’ three times. They give up and sit with their phones.”', '“As soon as she leaves, the game continues as before.”'], { fill: C.cream, edge: C.olive, size: 15 });
  o.push(ex.svg);
  const steps = [
    ['Themes', 'Status by age and gender; control of shared space.'],
    ['Evidence', '“After this game” three times suggests polite exclusion.'],
    ['Meaning', 'Behaviour changes when the youth worker is present: awareness of what adults expect.'],
    ['Research process', 'The observer’s presence could also affect behaviour (Hawthorne effect).'],
    ['Limits', 'One evening, one club; the notes record the observer’s interpretation; the young people’s own explanations are missing.'],
  ];
  let y = 100;
  steps.forEach(([a, b], i) => {
    const c = card(410, y, 440, a, b, { fill: i % 2 ? C.tealLight : '#ffffff', edge: C.tealDark, size: 14, tsize: 16, pad: 12 });
    o.push(c.svg);
    y += c.h + 8;
  });
  return finish('Interpreting a qualitative extract', o.join(''), Math.max(y, 100 + ex.h) + 18, [
    'Qualitative data gives meanings and experiences, not numbers.',
    'One extract is not representative of everyone.',
    ['An unstructured interview could add the young people’s own words.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-percentage-points-and-change', after: '### Percentages and percentage points', svg: points(),
    alt: 'Bar chart of invented data on households with internet access. Country X rose from 20 percent in 2010 to 60 percent in 2020, a rise of 40 percentage points or a 200 percent increase. Country Y rose from 70 percent to 91 percent, a rise of 21 percentage points or a 30 percent increase.',
    caption: 'The same rise as percentage points and as percentage change (invented data).' },
  { name: '02-raw-numbers-and-rates', after: '### Raw numbers and rates', svg: rates(),
    alt: 'Two bar charts of invented data. Raw recorded thefts: Town A 1,200 and Town B 900. Rate per 1,000 people: Town A 30 and Town B 45, because Town A has 40,000 people and Town B 20,000. Town B has the higher rate.',
    caption: 'Compare rates, not raw numbers, when populations differ (invented data).' },
  { name: '03-mean-and-median', after: '### Averages', svg: averages(),
    alt: 'Bar chart of five invented weekly incomes: 200, 250, 300, 350 and 2,000. The mean is 620 and the median is 300. The one very high income pulls the mean up, so the median is a better picture of a typical person.',
    caption: 'One very high value pulls the mean up; the median stays at 300 (invented data).' },
  { name: '04-qualitative-extract', after: '## Part 2: qualitative data', svg: qualitative(),
    alt: 'Steps for interpreting a qualitative extract, using invented youth club field notes. Identify themes, quote evidence, interpret meaning, consider the research process including the Hawthorne effect, and state limits such as one evening, one club and missing voices.',
    caption: 'Themes, evidence, meaning, research process and limits (invented extract).' },
];
