// Figures for Edexcel International GCSE Economics (4EC1) 1.1.6, Externalities.
// Numbers are the lesson's own: airport private costs 18 000, noise and air pollution 7 500, congestion 2 500, revenue 24 000;
// college course private benefit 39 000, social benefit 54 000, cost to student 42 000.
import { C, t, arrow, rect, line, dash, para, card, finish, fmt, PAL } from '../edexcel-igcse-economics-helpers.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-externalities';

// ---------- 1. Private or external? Ask who pays ----------
function who() {
  const o = [];
  o.push(rect(200, 100, 500, 56, '#ffffff', C.muted, 3, 14));
  o.push(t(450, 136, 'A cost arises from an activity: who pays it?', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(arrow(380, 158, 215, 196, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(520, 158, 685, 196, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(card(50, 200, 330, 100, 'PRIVATE', 'The producer or consumer making the decision pays it', PAL.teal[0], PAL.teal[1], { tsize: 22, bsize: 16 }));
  o.push(card(520, 200, 330, 100, 'EXTERNAL', 'Someone else bears it, without compensation', PAL.rust[0], PAL.rust[1], { tsize: 22, bsize: 16 }));
  o.push(t(450, 340, 'Three external costs, each with its third parties', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const ex = [
    ['Pollution', 'A cement works releases dust and fumes', 'Residents with breathing problems, farmers with damaged crops, the health service'],
    ['Congestion', 'A new warehouse sends 300 lorries a day through a town centre', 'Other road users, bus passengers, shops that customers avoid'],
    ['Environmental damage', 'A quarry removes a hillside and woodland', 'Walkers, wildlife that loses habitat, future generations'],
  ];
  ex.forEach(([n, act, tp], i) => {
    const x = 50 + i * 275;
    o.push(rect(x, 360, 250, 250, PAL.gold[0], PAL.gold[1], 3.5, 14));
    o.push(t(x + 125, 394, n, { size: 19, weight: 700, anchor: 'middle', fill: C.olive }));
    o.push(para(x + 125, 424, act, 220, { size: 15 }).svg);
    o.push(t(x + 125, 500, 'Third parties affected', { size: 14, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(para(x + 125, 524, tp, 220, { size: 15 }).svg);
  });
  return finish('Private or external? Ask who pays', o.join(''), 640, [
    'A third party is anyone affected who is neither the buyer nor the seller.',
    'Strong answers name the activity, the harm and the third party.',
    ['Pollution is an external cost only because the harm falls on people who are not paid for it.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Social costs: the airport ----------
function airport() {
  const o = [];
  const x0 = 100, sc = 0.025;
  o.push(t(x0, 118, 'Costs of 20 extra flights, per day', { size: 18, weight: 700, fill: C.muted }));
  // private
  o.push(t(x0, 168, 'Private costs: the airport’s own', { size: 17, weight: 700 }));
  o.push(rect(x0, 178, 18000 * sc, 56, PAL.teal[0], PAL.teal[1], 3, 4));
  o.push(t(x0 + 12, 214, '18 000', { size: 20, weight: 700, fill: C.tealDark }));
  // external
  o.push(t(x0, 282, 'External costs: borne by third parties', { size: 17, weight: 700 }));
  o.push(rect(x0, 292, 7500 * sc, 56, PAL.rust[0], PAL.rust[1], 3, 4));
  o.push(t(x0 + 10, 318, 'Noise and air', { size: 14, weight: 700, fill: C.rust }));
  o.push(t(x0 + 10, 338, 'pollution 7 500', { size: 14, weight: 700, fill: C.rust }));
  o.push(rect(x0 + 7500 * sc, 292, 2500 * sc, 56, '#ecc2a6', PAL.rust[1], 3, 4));
  o.push(t(x0 + 7500 * sc + 31, 368, 'Congestion 2 500', { size: 14, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(x0 + 10000 * sc + 14, 328, '= 10 000', { size: 20, weight: 700 }));
  // social
  o.push(t(x0, 396, 'Social costs: private + external', { size: 17, weight: 700 }));
  o.push(rect(x0, 406, 18000 * sc, 56, PAL.teal[0], PAL.teal[1], 3, 4));
  o.push(rect(x0 + 18000 * sc, 406, 10000 * sc, 56, PAL.rust[0], PAL.rust[1], 3, 4));
  o.push(t(x0 + 12, 442, '18 000', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 18000 * sc + 12, 442, '10 000', { size: 20, weight: 700, fill: C.rust }));
  o.push(t(x0 + 28000 * sc + 14, 442, '28 000', { size: 24, weight: 700 }));
  // revenue marker
  o.push(dash(x0 + 24000 * sc, 384, x0 + 24000 * sc, 476, C.ink, 2.5));
  o.push(t(x0 + 24000 * sc, 500, 'revenue 24 000', { size: 15, weight: 700, anchor: 'middle' }));
  return finish('Social costs = private costs + external costs', o.join(''), 520, [
    'Study guide example: the airport sees costs of 18 000, but society bears 28 000.',
    'Revenue of 24 000 gives the airport a private profit of 6 000.',
    ['Society loses 28 000 − 24 000 = 4 000 a day once all costs are counted.', { fill: C.rust }],
  ]);
}

// ---------- 3. Social benefits: the college course ----------
function course() {
  const o = [];
  const x0 = 100, sc = 0.0125;
  o.push(t(x0, 118, 'Benefit of one engineering course, per student', { size: 18, weight: 700, fill: C.muted }));
  o.push(t(x0, 168, 'Private benefit: the student’s own', { size: 17, weight: 700 }));
  o.push(rect(x0, 178, 39000 * sc, 56, PAL.teal[0], PAL.teal[1], 3, 4));
  o.push(t(x0 + 12, 214, '39 000', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(x0, 282, 'Social benefit: private + external', { size: 17, weight: 700 }));
  o.push(rect(x0, 292, 39000 * sc, 56, PAL.teal[0], PAL.teal[1], 3, 4));
  o.push(rect(x0 + 39000 * sc, 292, 15000 * sc, 56, PAL.gold[0], PAL.gold[1], 3, 4));
  o.push(t(x0 + 12, 328, '39 000', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 39000 * sc + 56, 328, '15 000', { size: 20, weight: 700, fill: C.olive }));
  o.push(t(x0 + 54000 * sc + 14, 328, '54 000', { size: 24, weight: 700 }));
  o.push(t(x0 + 42000 * sc + 10, 372, 'external benefit', { size: 15, weight: 700, fill: C.olive }));
  // cost line
  o.push(dash(x0 + 42000 * sc, 150, x0 + 42000 * sc, 390, C.rust, 3));
  o.push(t(x0 + 42000 * sc - 10, 138, 'cost to the student: 42 000', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(x0 + 42000 * sc - 10, 156, '(fees and lost earnings)', { size: 14, fill: C.rust, anchor: 'end' }));
  return finish('Social benefit is greater than the cost', o.join(''), 420, [
    'Study guide example: private benefit 39 000 is below the cost of 42 000.',
    'The student would not enrol, but social benefit 54 000 is above the cost.',
    ['External benefit = 54 000 − 39 000 = 15 000: society gains if the student enrols.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-private-or-external', after: '## Who are the "third parties"?', svg: who(),
    alt: 'A cost arises from an activity. If the producer or consumer making the decision pays it, it is private. If someone else bears it without compensation, it is external. Three external costs with third parties: pollution from a cement works harms residents, farmers and the health service; congestion from warehouse lorries delays road users, bus passengers and shops; environmental damage from a quarry affects walkers, wildlife and future generations.',
    caption: 'Ask who pays: private if the decision maker, external if a third party.' },
  { name: '02-airport-social-costs', after: "### Worked example 1: an airport's extra flights", svg: airport(),
    alt: 'Bars showing an airport’s costs per day. Private costs are 18 000. External costs are noise and air pollution of 7 500 plus congestion of 2 500, which is 10 000. Social costs are 18 000 plus 10 000, which is 28 000. Revenue of 24 000 is marked, so society loses 4 000 a day.',
    caption: 'Social costs are the airport’s costs plus the external costs.' },
  { name: '03-course-social-benefit', after: '### Worked example 2: a college course', svg: course(),
    alt: 'Bars showing the benefit of an engineering course per student. Private benefit is 39 000. Social benefit is 39 000 plus an external benefit of 15 000, which is 54 000. A dashed line marks the cost to the student of 42 000, above the private benefit but below the social benefit.',
    caption: 'The private benefit is below the cost, but the social benefit is above it.' },
];
