// Figures for Edexcel International GCSE Economics (4EC1) 1.1.5, The mixed economy.
// Numbers are the lesson's own: fireworks display (cost 20 000, 5 000 households value it at 6, 1 200 pay 6, tax 4 each);
// state telephone company (charge 20 to 17, employees 12 000 to 9 600, rivals 0 to 2, sale 600 million, subsidy 40 million).
import { C, t, arrow, rect, line, dash, para, midpara, card, finish, fmt, PAL } from '../edexcel-igcse-economics-helpers.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-the-mixed-economy';

// ---------- 1. Private and public sector: ownership, control, aims ----------
function sectors() {
  const o = [];
  const rows = [
    ['Ownership', 'Owned by individuals or shareholders', 'Owned by the state on behalf of citizens'],
    ['Control', 'Run by owners or the managers they appoint', 'Controlled by government ministers, local councils or officials they appoint'],
    ['Aims', 'Usually aim for profit', 'Usually aim to provide a service for the public, such as fair access, even if it makes no profit'],
  ];
  o.push(rect(210, 108, 260, 44, PAL.gold[0], PAL.gold[1], 3, 10));
  o.push(t(340, 138, 'Private sector', { size: 20, weight: 700, anchor: 'middle', fill: PAL.gold[1] }));
  o.push(rect(590, 108, 260, 44, PAL.blue[0], PAL.blue[1], 3, 10));
  o.push(t(720, 138, 'Public sector', { size: 20, weight: 700, anchor: 'middle', fill: PAL.blue[1] }));
  rows.forEach(([n, a, b], i) => {
    const y = 166 + i * 112;
    o.push(rect(50, y, 150, 100, PAL.teal[0], PAL.teal[1], 3, 10));
    o.push(t(125, y + 56, n, { size: 19, weight: 700, anchor: 'middle', fill: PAL.teal[1] }));
    o.push(rect(210, y, 260, 100, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(midpara(340, y + 50, a, 235, { size: 16 }).svg);
    o.push(t(530, y + 56, 'whereas', { size: 14, weight: 700, anchor: 'middle', fill: C.muted }));
    o.push(rect(590, y, 260, 100, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(midpara(720, y + 50, b, 235, { size: 16 }).svg);
  });
  return finish('Private and public sector compared', o.join(''), 512, [
    'A mixed economy allocates resources through both sectors.',
    'Compare like with like in one sentence: the word “whereas” forces the comparison.',
    ['A point stated for one sector only (“private firms want profit”) is only half a difference.', { fill: C.rust }],
  ]);
}

// ---------- 2. Testing goods ----------
function goods() {
  const o = [];
  const rows = [
    ['A lighthouse', 'No', 'No', 'Yes'], ['National defence', 'No', 'No', 'Yes'],
    ['A public fireworks display seen from the streets', 'No', 'No', 'Yes'],
    ['A football match in a ticketed stadium', 'Yes', 'Partly', 'No'], ['A school place', 'Yes', 'Yes', 'No'], ['A sandwich', 'Yes', 'Yes', 'No'],
  ];
  const cols = [[480, 'Excludable?'], [610, 'Rival?'], [740, 'Public good?']];
  o.push(t(50, 126, 'Good', { size: 16, weight: 700, fill: C.muted }));
  cols.forEach(([x, h]) => o.push(t(x + 55, 126, h, { size: 16, weight: 700, anchor: 'middle', fill: C.muted })));
  rows.forEach(([g, e, r, p], i) => {
    const y = 140 + i * 64;
    o.push(rect(50, y, 420, 54, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(midpara(260, y + 27, g, 390, { size: 16, weight: 700 }).svg);
    [e, r, p].forEach((v, j) => {
      const yes = v === 'Yes', partly = v === 'Partly';
      const pal = j === 2 ? (yes ? PAL.teal : PAL.rust) : PAL.gold;
      o.push(rect(cols[j][0], y, 110, 54, pal[0], pal[1], 3, 10));
      o.push(t(cols[j][0] + 55, y + 34, v, { size: 18, weight: 700, anchor: 'middle', fill: pal[1] }));
    });
  });
  return finish('Testing goods: is it a public good?', o.join(''), 534, [
    'A public good is both non-excludable and non-rival.',
    'Both tests must hold: the ticketed football match fails because tickets exclude and seats run out.',
    ['Not every government-provided service is a public good: a school place is excludable and rival.', { fill: C.rust }],
  ]);
}

// ---------- 3. Free rider problem ----------
function freeRider() {
  const o = [];
  const x0 = 60, sc = 0.02;
  o.push(t(450, 108, 'A town of 5 000 households could have a fireworks display costing 20 000', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(x0, 156, 'Total benefit: 5 000 households × 6', { size: 17, weight: 700 }));
  o.push(rect(x0, 166, 30000 * sc, 46, PAL.teal[0], PAL.teal[1], 3, 4));
  o.push(t(x0 + 14, 198, '30 000', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(t(x0, 256, 'Cost of the display', { size: 17, weight: 700 }));
  o.push(rect(x0, 266, 20000 * sc, 46, PAL.gold[0], PAL.gold[1], 3, 4));
  o.push(t(x0 + 14, 298, '20 000', { size: 21, weight: 700, fill: C.olive }));
  o.push(t(x0, 356, 'Voluntary payments: only 1 200 households pay 6 each', { size: 17, weight: 700 }));
  o.push(rect(x0, 366, 7200 * sc, 46, PAL.rust[0], PAL.rust[1], 3, 4));
  o.push(t(x0 + 10, 398, '7 200', { size: 21, weight: 700, fill: C.rust }));
  o.push(`<rect x="${x0 + 7200 * sc}" y="366" width="${12800 * sc}" height="46" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="8 6"/>`);
  o.push(t(x0 + 7200 * sc + 14, 398, 'shortfall 12 800', { size: 19, weight: 700, fill: C.rust }));
  return finish('The free rider problem', o.join(''), 450, [
    'Study guide example. The display can be seen from the streets, so most households free ride.',
    'No firm will put it on, although its benefit (30 000) is worth more than its cost (20 000).',
    ['Council tax of 20 000 ÷ 5 000 = 4 per household leaves each household 6 − 4 = 2 better off.', { fill: C.tealDark }],
  ]);
}

// ---------- 4. Privatisation: telephone company ----------
function privatisation() {
  const o = [];
  const heads = [[330, 'Before'], [510, 'Two years after'], [695, 'Change']];
  heads.forEach(([x, h]) => o.push(t(x + 70, 126, h, { size: 16, weight: 700, anchor: 'middle', fill: C.muted })));
  const rows = [
    ['Monthly line charge', '20', '17', '−15%', PAL.teal],
    ['Employees', '12 000', '9 600', '−20% (2 400 jobs)', PAL.rust],
    ['Rival firms allowed', '0', '2', 'competition enters', PAL.blue],
  ];
  rows.forEach(([n, a, b, c, pal], i) => {
    const y = 140 + i * 84;
    o.push(rect(50, y, 260, 70, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(midpara(180, y + 35, n, 230, { size: 17, weight: 700 }).svg);
    o.push(rect(330, y, 140, 70, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(t(400, y + 44, a, { size: 24, weight: 700, anchor: 'middle' }));
    o.push(arrow(472, y + 35, 508, y + 35, { w: 3 }));
    o.push(rect(510, y, 140, 70, pal[0], pal[1], 3, 10));
    o.push(t(580, y + 44, b, { size: 24, weight: 700, anchor: 'middle', fill: pal[1] }));
    o.push(rect(680, y, 170, 70, pal[0], pal[1], 3, 10));
    o.push(midpara(765, y + 35, c, 150, { size: 16, weight: 700, fill: pal[1] }).svg);
  });
  o.push(rect(50, 398, 800, 64, PAL.gold[0], PAL.gold[1], 3, 12));
  o.push(t(70, 426, 'Government: sold the company for 600 million; no longer pays a subsidy of 40 million a year.', { size: 16, weight: 700 }));
  o.push(t(70, 450, 'The proceeds equal 600 ÷ 40 = 15 years of the old subsidy.', { size: 16 }));
  return finish('Privatising a state telephone company', o.join(''), 490, [
    'Study guide example. Prices fell because two rivals entered the market.',
    'That would not happen if the firm kept a monopoly.',
    ['The effects depend on competition: a private monopoly could raise prices instead.', { fill: C.rust }],
  ]);
}

export const figures = [
  { name: '01-private-and-public', after: '## Ownership, control and aims (point c)', svg: sectors(),
    alt: 'Comparison of the private and public sector. Ownership: private firms are owned by individuals or shareholders, whereas public organisations are owned by the state on behalf of citizens. Control: private firms are run by owners or appointed managers, whereas public organisations are controlled by ministers, councils or appointed officials. Aims: private firms usually aim for profit, whereas public organisations usually aim to provide a service for the public.',
    caption: 'Compare the sectors like with like, using “whereas”.' },
  { name: '02-testing-public-goods', after: '### Testing goods', svg: goods(),
    alt: 'Table testing six goods. A lighthouse, national defence and a public fireworks display are non-excludable and non-rival, so they are public goods. A ticketed football match is excludable and partly rival, a school place and a sandwich are excludable and rival, so none of these are public goods.',
    caption: 'A public good must be both non-excludable and non-rival.' },
  { name: '03-free-rider-fireworks', after: '### Worked example: the free rider problem', svg: freeRider(),
    alt: 'Bars for a fireworks display in a town of 5 000 households. Total benefit is 30 000 and the cost is 20 000. Voluntary payments from 1 200 households paying 6 each raise only 7 200, a shortfall of 12 800, so no firm provides the display.',
    caption: 'Free riders leave a shortfall, so a profit-seeking firm will not supply the good.' },
  { name: '04-privatisation-telephone', after: '### Worked example: a state telephone company', svg: privatisation(),
    alt: 'Before and two years after privatisation of a state telephone company. The monthly line charge falls from 20 to 17, a fall of 15 percent. Employees fall from 12 000 to 9 600, a fall of 20 percent or 2 400 jobs. Rival firms allowed rise from 0 to 2. The government raised 600 million, which equals 15 years of the old 40 million subsidy.',
    caption: 'Lower prices followed because rivals entered, at a cost of jobs.' },
];
