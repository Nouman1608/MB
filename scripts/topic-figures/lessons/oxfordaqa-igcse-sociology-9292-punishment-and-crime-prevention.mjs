// Figures for OxfordAQA International GCSE Sociology 9292, Punishment and Crime Prevention (3.2.2.3).
// All content is the lesson's own (six aims with examples, Foucault's panopticon, five types of policing, surveillance and Zuboff).
import { C, card, cardRow, finish, t, arrow, rect } from './oxfordaqa-igcse-sociology-9292-helpers.mjs';

export const slug = 'oxfordaqa-igcse-sociology-9292-punishment-and-crime-prevention';

// ---------- 1. Six aims of punishment ----------
function aims() {
  const o = [];
  const data = [
    ['Retribution', 'The offender deserves to suffer in proportion to the crime.', 'A long sentence for a serious violent offence'],
    ['Deterrence', 'Discouraging crime by making punishment feared: individual (the offender) or general (everyone else).', 'Publicised heavy fines for a common offence'],
    ['Rehabilitation', 'Reforming the offender so they will not reoffend.', 'Education, training or drug treatment in prison'],
    ['Incapacitation', 'Removing the offender’s ability to offend (public protection).', 'Imprisonment; driving bans'],
    ['Reparation', 'The offender repairs the harm done.', 'Compensation; unpaid community work'],
    ['Denunciation', 'Society publicly expresses its disapproval.', 'A court’s formal condemnation in sentencing'],
  ];
  const fills = [['#f3d9c8', C.rust], [C.cream, C.olive], [C.tealLight, C.tealDark]];
  let y = 100;
  for (let r = 0; r < 2; r++) {
    const row = cardRow(50, y, 800, 16, data.slice(r * 3, r * 3 + 3).map(([a, b, c], i) => ({
      title: a, body: [b, 'Example: ' + c], fill: fills[(r * 3 + i) % 3][0], edge: fills[(r * 3 + i) % 3][1],
    })), { size: 13, tsize: 18, pad: 12 });
    o.push(row.svg);
    y += row.h + 16;
  }
  return finish('Six aims of punishment', o.join(''), y + 6, [
    'Aims often overlap or conflict: a short prison sentence may satisfy retribution',
    'but do little for rehabilitation.',
    ['Do not confuse deterrence with incapacitation.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Foucault and the panopticon ----------
function panopticon() {
  const o = [];
  const cx = 230, cy = 270, R = 130;
  o.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3.5"/>`);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x = cx + Math.cos(a) * (R - 18), y = cy + Math.sin(a) * (R - 18);
    o.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="#ffffff" stroke="${C.tealDark}" stroke-width="2.5"/>`);
  }
  [1, 4, 7, 10].forEach((i) => {
    const a = (i / 12) * Math.PI * 2;
    const x = cx + Math.cos(a) * (R - 32), y = cy + Math.sin(a) * (R - 32);
    o.push(`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${C.rust}" stroke-width="2" stroke-dasharray="6 5"/>`);
  });
  o.push(`<circle cx="${cx}" cy="${cy}" r="38" fill="${C.cream}" stroke="${C.olive}" stroke-width="3.5"/>`);
  o.push(t(cx, cy + 5, 'Tower', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(cx, cy + R + 36, 'Bentham’s panopticon: inmates can always be', { size: 14, anchor: 'middle' }));
  o.push(t(cx, cy + R + 56, 'watched without knowing when', { size: 14, anchor: 'middle' }));
  const c1 = card(450, 120, 400, 'Before: public, physical spectacles', 'Punishment as public events such as executions.', { fill: '#f3d9c8', edge: C.rust, size: 14, tsize: 16 });
  o.push(c1.svg);
  o.push(arrow(650, 120 + c1.h + 4, 650, 120 + c1.h + 34, { w: 3 }));
  const y2 = 120 + c1.h + 40;
  const c2 = card(450, y2, 400, 'After: discipline', 'Control of the mind through constant observation.', { fill: C.tealLight, edge: C.tealDark, size: 14, tsize: 16 });
  o.push(c2.svg);
  o.push(arrow(650, y2 + c2.h + 4, 650, y2 + c2.h + 34, { w: 3 }));
  const y3 = y2 + c2.h + 40;
  const c3 = card(450, y3, 400, 'Result: self-regulation', 'People who might be watched at any time begin to watch themselves.', { fill: C.cream, edge: C.olive, size: 14, tsize: 16 });
  o.push(c3.svg);
  return finish('Foucault: from spectacle to discipline', o.join(''), Math.max(cy + R + 76, y3 + c3.h + 10), [
    'Foucault, Discipline and Punish (1975): the panopticon is a model of control.',
    'The idea links punishment to surveillance in wider society.',
  ]);
}

// ---------- 3. Types of policing ----------
function policing() {
  const o = [];
  const data = [
    ['Policing by consent', 'Police authority rests on public co-operation and trust; associated with the creation of London’s Metropolitan Police in 1829.', 'Depends on trust, which may be weaker in some communities.'],
    ['Community policing', 'Officers work in a local area, build relationships and solve local problems.', 'Builds trust and intelligence, but needs resources.'],
    ['Zero-tolerance policing', 'Strict enforcement against even minor offences; the “broken windows” idea of Wilson and Kelling (1982).', 'May reduce disorder, but can damage relations with communities that feel targeted.'],
    ['Intelligence-led and predictive', 'Using data to target places and people judged at risk.', 'Efficient use of resources, but data may reproduce existing biases.'],
    ['Situational prevention', 'Reducing opportunities through design: locks, lighting, CCTV (associated with Ronald Clarke).', 'Can work locally, but crime may be displaced to other places or times.'],
  ];
  o.push(t(60, 120, 'TYPE AND MAIN IDEA', { size: 14, weight: 700, fill: C.muted }));
  o.push(t(530, 120, 'POINTS FOR EVALUATION', { size: 14, weight: 700, fill: C.muted }));
  let y = 130;
  data.forEach(([a, b, c]) => {
    const l = card(50, y, 460, a, b, { fill: C.tealLight, edge: C.tealDark, size: 13, tsize: 16, pad: 12 });
    const r = card(525, y, 325, '', c, { fill: '#ffffff', edge: C.panelEdge, size: 13, pad: 12, h: l.h });
    o.push(card(50, y, 460, a, b, { fill: C.tealLight, edge: C.tealDark, size: 13, tsize: 16, pad: 12, h: l.h }).svg, r.svg);
    y += l.h + 10;
  });
  return finish('Five types of policing', o.join(''), y + 8, [
    'Do not treat zero-tolerance policing as simply “strict”:',
    'give its rationale and its criticisms.',
  ]);
}

// ---------- 4. Surveillance ----------
function surveillance() {
  const o = [];
  const a = card(50, 100, 800, 'SURVEILLANCE: monitoring behaviour, movements or communications', 'CCTV, automatic number-plate recognition, facial recognition, monitoring of online activity, and data collected through phones, payment cards and apps.', { fill: C.cream, edge: C.olive, size: 14, tsize: 16 });
  o.push(a.svg);
  const y1 = 100 + a.h + 14;
  const z = card(50, y1, 800, 'Zuboff, The Age of Surveillance Capitalism (2019)', 'Technology companies collect vast amounts of data about users’ behaviour and use it to predict and influence that behaviour for profit. Social control extends beyond the state to private companies.', { fill: '#dfe9f6', edge: C.blue, size: 14, tsize: 16 });
  o.push(z.svg);
  const y2 = y1 + z.h + 18;
  o.push(t(50, y2 + 14, 'Sociological debates', { size: 18, weight: 700 }));
  const row = cardRow(50, y2 + 26, 800, 14, [
    { title: 'Effectiveness', body: 'Does it prevent crime, or mainly help detect it afterwards?', fill: C.tealLight, edge: C.tealDark },
    { title: 'Displacement', body: 'Does visible surveillance simply move crime elsewhere?', fill: C.tealLight, edge: C.tealDark },
    { title: 'Privacy and power', body: 'Who watches, who is watched, and who controls the data?', fill: C.tealLight, edge: C.tealDark },
    { title: 'Inequality', body: 'Some groups and areas are watched more closely than others.', fill: C.tealLight, edge: C.tealDark },
  ], { size: 13, tsize: 16, pad: 12 });
  o.push(row.svg);
  return finish('Surveillance and social control', o.join(''), y2 + 26 + row.h + 24, [
    'Surveillance is not only CCTV.',
    'Name Zuboff or Foucault with their argument, not just the name.',
  ]);
}

export const figures = [
  { name: '01-aims-of-punishment', after: '## The aims of punishment', svg: aims(),
    alt: 'Six aims of punishment with examples. Retribution: a long sentence for a serious violent offence. Deterrence: publicised heavy fines. Rehabilitation: education, training or drug treatment in prison. Incapacitation: imprisonment or driving bans. Reparation: compensation or unpaid community work. Denunciation: a court formally condemning the offence in sentencing.',
    caption: 'Six aims of punishment, each with an example.' },
  { name: '02-foucault-panopticon', after: '## Perspectives on punishment', svg: panopticon(),
    alt: 'A circle of cells around a central tower, Bentham\'s panopticon, where inmates can always be watched without knowing when. Foucault argued punishment moved from public physical spectacles such as executions to discipline, controlling the mind through constant observation, so that people who might be watched at any time begin to watch themselves.',
    caption: 'Foucault: the panopticon as a model of discipline through observation.' },
  { name: '03-types-of-policing', after: '## Crime prevention: types of policing', svg: policing(),
    alt: 'Five types of policing with their main idea and a point for evaluation: policing by consent, community policing, zero-tolerance policing, intelligence-led and predictive policing, and situational crime prevention.',
    caption: 'Five types of policing and a point of evaluation for each.' },
  { name: '04-surveillance-debates', after: '## Surveillance', svg: surveillance(),
    alt: 'Surveillance includes CCTV, number-plate recognition, facial recognition, monitoring of online activity and data from phones, cards and apps. Zuboff argued technology companies collect data to predict and influence behaviour for profit. Four debates: effectiveness, displacement, privacy and power, and inequality.',
    caption: 'Forms of surveillance, Zuboff\'s argument and four debates.' },
];
