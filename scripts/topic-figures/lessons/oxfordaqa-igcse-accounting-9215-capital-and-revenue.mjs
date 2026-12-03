// Figure for OxfordAQA International GCSE Accounting 9215, Capital and revenue (3.3).
// Content is the lesson's own four tests and the notes' reminders.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-capital-and-revenue';
const W = 900;

function tests() {
  const o = [];
  const steps = [
    ['1', 'Does it buy or create a', 'non-current asset?'],
    ['2', 'Is it a cost of getting that', 'asset ready for use?'],
    ['3', 'Does it improve the asset,', 'or only restore it?'],
    ['4', 'Is the benefit used up', 'within the period?'],
  ];
  const outcome = [
    ['Capital', C.tealLight, C.tealDark],
    ['Capital', C.tealLight, C.tealDark],
    ['Improves: capital|Restores only: revenue', C.tealLight, C.tealDark],
    ['Yes: revenue', C.cream, C.olive],
  ];
  steps.forEach(([n, a, b], i) => {
    const y = 120 + i * 100;
    o.push(rect(50, y, 400, 76, '#ffffff', C.ink, 3, 14));
    o.push(`<circle cx="86" cy="${y + 38}" r="20" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`, t(86, y + 46, n, { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(122, y + 33, a, { size: 18, weight: 700 }), t(122, y + 56, b, { size: 18, weight: 700 }));
    o.push(arrow(455, y + 38, 530, y + 38, { w: 3 }));
    o.push(t(492, y + 28, 'yes', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
    const [txt, fill, edge] = outcome[i];
    o.push(rect(535, y + 8, 315, 60, fill, edge, 3, 12), ...txt.split('|').map((s, k, a) => t(692, y + (a.length > 1 ? 37 + k * 24 : 46), s, { size: a.length > 1 ? 19 : 21, weight: 700, anchor: 'middle', fill: k ? C.olive : edge })));
  });
  o.push(t(450, 108, 'Ask in this order and stop at the first test that decides it', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(50, 535, 800, [
    'Judge by what the spending produced, never by the name of the account it was posted to.',
    'Wages for building an extension and carriage on a new machine are capital.',
    ['A repair, replacing a worn part, and training staff to use a new machine are revenue.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 535 + n.height + 30, 'Capital or revenue expenditure: four tests', o.join('\n'));
}

export const figures = [
  { name: '01-four-tests', after: '## Four tests for any payment', svg: tests(),
    alt: 'Four numbered tests for classifying a payment. 1 Does it buy or create a non-current asset: capital. 2 Is it a cost of getting that asset ready for use: capital. 3 Does it improve the asset or only restore it: an improvement is capital, a repair is revenue. 4 Is the benefit used up within the period: revenue. Judge by what the spending produced, not by the account name.',
    caption: 'Work through the four tests in order to classify a payment.' },
];
