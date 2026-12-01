// Figures for IB DP Business 3.1 Introduction to finance.
// Content is the lesson's own capital/revenue test and borderline cases; no example numbers.
import { C, t, arrow, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-3-1';

function test() {
  const o = [];
  const q = box(100, 100, 700, { title: 'The test', body: 'Does this spending create or improve an asset that will serve the business for more than a year?', tone: 'cream', size: 17, tsize: 19 });
  o.push(q.svg);
  const y = 100 + q.h + 56;
  o.push(arrow(300, 100 + q.h + 3, 250, y - 3, { color: C.tealDark, marker: 'ahT' }), arrow(600, 100 + q.h + 3, 650, y - 3, { color: C.rust, marker: 'ahR' }));
  o.push(t(240, 100 + q.h + 34, 'Yes', { size: 18, weight: 700, anchor: 'end', fill: C.tealDark }), t(660, 100 + q.h + 34, 'No', { size: 18, weight: 700, fill: C.rust }));
  const r = row(50, y, [395, 395], [
    { title: 'Capital expenditure', body: ['Appears as a non-current asset on the statement of financial position; cost spread over its life.', 'Examples: machinery; delivery and installation of new equipment; a major extension; a software licence bought outright for several years.'], tone: 'teal', anchor: 'start', size: 14 },
    { title: 'Revenue expenditure', body: ['Appears as an expense in the statement of profit or loss for the year.', 'Examples: wages; raw materials and stock; routine maintenance such as new tyres; staff training, even on new equipment; monthly software subscriptions.'], tone: 'rust', anchor: 'start', size: 14 },
  ], 10);
  o.push(r.svg);
  return fin('Capital or revenue expenditure?', o, y + r.h + 30, [
    'Capital recorded as revenue understates profit and assets; revenue recorded as capital overstates them.',
    'Large capital spending may need longer-term finance; revenue spending is paid from trading cash.',
  ]);
}

export const figures = [
  { name: '01-capital-or-revenue-test', after: '## Capital expenditure and revenue expenditure', svg: test(),
    alt: 'Decision diagram. The test asks whether spending creates or improves an asset that will serve the business for more than a year. If yes, it is capital expenditure, shown as a non-current asset on the statement of financial position. If no, it is revenue expenditure, shown as an expense in the statement of profit or loss. Examples are listed for each, and misclassification effects are noted.',
    caption: 'The capital versus revenue test, with examples and where each appears in the accounts.' },
];
