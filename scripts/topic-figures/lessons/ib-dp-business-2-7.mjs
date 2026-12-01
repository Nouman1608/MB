// Figures for IB DP Business 2.7 Industrial/employee relations (HL).
// Content is the lesson's own escalation ladder and its resolution methods; no example numbers.
import { C, t, arrow, fin, box, row, rect } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-2-7';

function ladder() {
  const o = [];
  o.push(t(300, 106, 'Employee approach', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(660, 106, 'Employer approach', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  const steps = [
    ['Collective bargaining', 'Collective bargaining'],
    ['Work-to-rule', 'Changes of contract'],
    ['Strike action', 'Threats of redundancies'],
    ['', 'Lockouts or closure'],
  ];
  let y = 124;
  steps.forEach(([e, m], i) => {
    const h = 64;
    o.push(`<circle cx="76" cy="${y + h / 2}" r="22" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + t(76, y + h / 2 + 8, String(i + 1), { size: 22, weight: 700, anchor: 'middle' }));
    o.push(rect(116, y, 360, h, ['#dce9e7', '#c7ddd9', '#b5d3cf', '#e8e8e8'][i], C.tealDark, 3, 12));
    o.push(rect(486, y, 364, h, ['#f7e6da', '#f3d9c8', '#eec6ac', '#e8b898'][i], C.rust, 3, 12));
    o.push(t(296, y + 40, e || 'No employee equivalent in the ladder', { size: 18, weight: 700, anchor: 'middle', fill: e ? C.ink : C.muted }));
    o.push(t(668, y + 40, m, { size: 18, weight: 700, anchor: 'middle' }));
    y += h + 14;
  });
  const r = row(50, y + 26, [260, 260, 260], [
    { title: 'Settle a current dispute', body: 'Conciliation: a neutral third party helps the sides agree. Arbitration: a neutral third party rules.', tone: 'blue', size: 14, tsize: 16 },
    { title: 'Prevent future disputes', body: 'Employee participation and industrial democracy; a no-strike agreement; a single-union agreement.', tone: 'teal', size: 14, tsize: 16 },
    { title: 'Why not go up the ladder?', body: 'Each step raises the cost to both sides and makes trust harder to rebuild.', tone: 'rust', size: 14, tsize: 16 },
  ], 10);
  o.push(r.svg);
  return fin('The escalation ladder (HL): pressure rises', o, y + 26 + r.h + 30, [
    'Both sides usually start low and move up only if talks fail.',
    'Conciliation and arbitration settle a dispute that has happened; the rest are mainly preventive.',
  ]);
}

export const figures = [
  { name: '01-escalation-ladder', after: '## The escalation ladder', svg: ladder(),
    alt: 'Escalation ladder with four steps. Step 1: collective bargaining for both sides. Step 2: employees work-to-rule, employer changes of contract. Step 3: employees strike action, employer threats of redundancies. Step 4: employer lockouts or closure. Below, conciliation and arbitration settle a current dispute, while participation and industrial democracy, no-strike agreements and single-union agreements prevent future disputes.',
    caption: 'Employee and employer approaches rise in pressure, and cost, step by step; resolution methods settle or prevent disputes.' },
];
