// Figures for OxfordAQA International GCSE Sociology 9292, Formal and Informal Social Control (3.2.2.3).
// All content is the lesson's own (sanctions table, agencies, consensus and conflict views, four perspectives).
import { C, card, cardRow, finish, t, arrow } from './oxfordaqa-igcse-sociology-9292-helpers.mjs';

export const slug = 'oxfordaqa-igcse-sociology-9292-formal-and-informal-social-control';

// ---------- 1. Sanctions grid ----------
function grid() {
  const o = [];
  const x0 = 50, lw = 130, gap = 14, cw = (800 - lw - gap * 2) / 2;
  const hdrY = 100;
  o.push(card(x0 + lw + gap, hdrY, cw, 'Positive (reward)', '', { fill: C.tealLight, edge: C.tealDark, center: true, h: 50 }).svg);
  o.push(card(x0 + lw + gap * 2 + cw, hdrY, cw, 'Negative (punishment)', '', { fill: '#f3d9c8', edge: C.rust, center: true, h: 50 }).svg);
  const rows = [
    ['INFORMAL', 'Praise, a smile, popularity, being included', 'A frown, teasing, gossip, being ignored'],
    ['FORMAL', 'A certificate, a promotion, a medal, a merit', 'A fine, a detention, dismissal, a prison sentence'],
  ];
  let y = hdrY + 50 + gap;
  rows.forEach(([r, a, b]) => {
    const H = Math.max(card(0, 0, cw, '', a).h, card(0, 0, cw, '', b).h, 84);
    o.push(card(x0, y, lw, '', '', { fill: C.cream, edge: C.olive, center: true, h: H }).svg + t(x0 + lw / 2, y + H / 2 + 7, r, { size: 19, weight: 700, anchor: 'middle', fill: C.olive }));
    o.push(card(x0 + lw + gap, y, cw, '', a, { fill: '#ffffff', edge: C.tealDark, center: true, size: 16, h: H }).svg);
    o.push(card(x0 + lw + gap * 2 + cw, y, cw, '', b, { fill: '#ffffff', edge: C.rust, center: true, size: 16, h: H }).svg);
    y += H + gap;
  });
  return finish('The sanctions grid', o.join(''), y + 14, [
    'A sanction is a reward or punishment that encourages conformity.',
    'A detention is a formal negative sanction within a school, not an informal one.',
    ['Marks come from precise examples placed in the correct box.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Agencies of informal and formal control ----------
function agencies() {
  const o = [];
  const lw = 390, rx = 460;
  o.push(card(50, 100, lw, 'INFORMAL: unwritten norms', '', { fill: C.tealLight, edge: C.tealDark, center: true, h: 46 }).svg);
  o.push(card(rx, 100, lw, 'FORMAL: written laws', '', { fill: C.cream, edge: C.olive, center: true, h: 46 }).svg);
  const inf = [
    ['Families', 'Parents reward and punish behaviour'],
    ['Schools', 'Teachers’ approval and the hidden curriculum'],
    ['Peers', 'The desire to fit in'],
    ['Media', 'Some behaviours shown as normal, others shameful'],
    ['Religion', 'Moral codes and the approval of a community'],
    ['Workplace', 'Promotion, bonuses, colleagues’ opinions'],
  ];
  let y = 160;
  inf.forEach(([a, b]) => { const c = card(50, y, lw, a, b, { fill: '#ffffff', edge: C.tealDark, size: 14, tsize: 16 }); o.push(c.svg); y += c.h + 10; });
  const frm = [
    ['Government and laws', 'The state creates laws that define what is criminal and sets the punishments'],
    ['Police and other enforcement agencies', 'Enforce laws and investigate breaches'],
    ['Criminal justice systems', 'Courts decide guilt and sentences; prisons and probation services carry them out'],
  ];
  let y2 = 160;
  frm.forEach(([a, b]) => { const c = card(rx, y2, lw, a, b, { fill: '#ffffff', edge: C.olive, size: 14, tsize: 16 }); o.push(c.svg); y2 += c.h + 10; });
  return finish('Agencies of social control', o.join(''), Math.max(y, y2) + 14, [
    'Some agencies use both: a school has written rules and detentions (formal)',
    'and teachers’ praise or classmates’ teasing (informal).',
    ['List agencies and explain how each controls behaviour.', { fill: C.tealDark }],
  ]);
}

// ---------- 3. Consensus and conflict views ----------
function views() {
  const o = [];
  o.push(card(150, 100, 600, 'Whose interests does social control serve?', '', { fill: C.cream, edge: C.olive, center: true, h: 52, tsize: 19 }).svg);
  const specs = [
    { title: 'CONSENSUS VIEW', fill: C.tealLight, edge: C.tealDark, body: ['Society is based on shared values.', 'Social control protects them for the benefit of everyone.', 'Laws reflect what most people agree is right.', 'Perspective: functionalist.'] },
    { title: 'CONFLICT VIEWS', fill: '#f3d9c8', edge: C.rust, body: ['Society is divided by unequal power.', 'Social control serves the interests of powerful groups.', 'A ruling class (Marxism) or men (feminism).'] },
  ];
  const row = cardRow(50, 190, 800, 30, specs, { size: 16, tsize: 20, center: false });
  o.push(row.svg);
  o.push(arrow(450, 152, 245, 186, { w: 3 }));
  o.push(arrow(450, 152, 655, 186, { w: 3 }));
  return finish('Consensus and conflict views', o.join(''), 190 + row.h + 30, [
    'Consensus and conflict are the overarching views.',
    'The four perspectives sit inside them.',
  ]);
}

// ---------- 4. Four perspectives ----------
function perspectives() {
  const o = [];
  const a = cardRow(50, 100, 800, 24, [
    { title: 'FUNCTIONALIST (consensus)', fill: C.tealLight, edge: C.tealDark, body: ['Durkheim: shared values, the collective conscience, hold society together.', 'Punishing rule-breakers reinforces values and shows the boundaries of acceptable behaviour.'] },
    { title: 'MARXIST (conflict)', fill: '#f3d9c8', edge: C.rust, body: ['Althusser: repressive state apparatuses (police, courts, army) control by force.', 'Ideological state apparatuses (education, media, religion, family) shape beliefs so inequality seems normal.'] },
  ], { size: 15 });
  o.push(a.svg);
  const y2 = 100 + a.h + 24;
  const b = cardRow(50, y2, 800, 24, [
    { title: 'FEMINIST (conflict)', fill: '#dfe9f6', edge: C.blue, body: ['Heidensohn, Women and Crime (1985): women are controlled more closely than men at home, in public and at work.', 'Used to explain why women commit less recorded crime.'] },
    { title: 'INTERACTIONIST', fill: C.cream, edge: C.olive, body: ['Becker, Outsiders (1963): deviance is the result of others successfully applying a label.', 'Moral entrepreneurs make the rules; enforcement is selective.'] },
  ], { size: 15 });
  o.push(b.svg);
  return finish('Four perspectives on social control', o.join(''), y2 + b.h + 28, [
    'Evaluation: functionalism assumes laws reflect everyone’s values.',
    'Marxism underplays laws that protect everyone, such as those against violence.',
    'Interactionism says little about where the power to label comes from.',
  ]);
}

export const figures = [
  { name: '01-sanctions-grid', after: '## Sanctions', svg: grid(),
    alt: 'A two by two grid of sanctions. Informal positive sanctions are praise, a smile, popularity and being included; informal negative are a frown, teasing, gossip and being ignored. Formal positive are a certificate, promotion, medal or merit; formal negative are a fine, detention, dismissal or prison sentence.',
    caption: 'Place each example in the correct box: a detention is a formal negative sanction.' },
  { name: '02-agencies-of-control', after: '## Agencies of formal control', svg: agencies(),
    alt: 'Two columns. Informal control by families, schools, peers, media, religion and the workplace, each with a short note on how it controls behaviour. Formal control by government and laws, police and other enforcement agencies, and criminal justice systems.',
    caption: 'Six informal agencies and three formal agencies, and how each controls behaviour.' },
  { name: '03-consensus-and-conflict', after: '## Consensus and conflict views', svg: views(),
    alt: 'The question whose interests does social control serve leads to two views. The consensus view holds that society rests on shared values and control benefits everyone. Conflict views hold that society is divided by unequal power and control serves powerful groups, such as a ruling class in Marxism or men in feminism.',
    caption: 'Consensus and conflict views of social control.' },
  { name: '04-four-perspectives', after: '## Four perspectives on social control', svg: perspectives(),
    alt: 'Four perspectives on social control. Functionalist: Durkheim and the collective conscience. Marxist: Althusser on repressive and ideological state apparatuses. Feminist: Heidensohn, Women and Crime 1985, on the control of women at home, in public and at work. Interactionist: Becker, Outsiders 1963, on labelling and moral entrepreneurs.',
    caption: 'Four perspectives, each with a named sociologist and an argument.' },
];
