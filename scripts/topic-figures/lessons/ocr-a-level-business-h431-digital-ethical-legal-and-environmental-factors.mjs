// Figures for OCR A Level Business H431, Digital, ethical, legal and environmental factors: the eleven legal areas.
import { C, t, row, fin, rect } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-digital-ethical-legal-and-environmental-factors';

function legal() {
  const areas = [
    ['Employment', 'Sets rights such as pay, notice and fair dismissal', 'Employment Rights Act 1996'],
    ['Equality', 'Prevents discrimination on protected characteristics', 'Equality Act 2010'],
    ['Company and partnership', 'Rules for forming and running businesses', 'Companies Act 2006'],
    ['Health and safety', 'Protects workers and others from harm', 'Health and Safety at Work etc. Act 1974'],
    ['Data protection', 'Controls how personal data is collected and used', 'Data Protection Act 2018'],
    ['Consumer protection', 'Goods must be as described and fit for purpose', 'Consumer Rights Act 2015'],
    ['Intellectual property', 'Protects inventions, designs, brands and creative work'],
    ['Planning', 'Controls land use and building'],
    ['Environmental', 'Limits pollution and waste'],
    ['Contract', 'Makes agreements enforceable'],
    ['Financial conduct', 'Keeps financial services honest'],
  ];
  const o = [];
  o.push(rect(52, 100, 26, 22, '#dce9e7', C.tealDark, 2.5, 5) + t(88, 118, 'Example UK law named', { size: 16 }));
  o.push(rect(330, 100, 26, 22, '#ffffff', C.panelEdge, 2.5, 5) + t(366, 118, 'No example law named here', { size: 16 }));
  const spec = (a) => ({ title: a[0], body: a[2] ? [a[1], 'Example: ' + a[2]] : [a[1]], tone: a[2] ? 'teal' : 'white', size: 15, tsize: 17 });
  let y = 142;
  for (let i = 0; i < areas.length; i += 3) {
    const chunk = areas.slice(i, i + 3);
    const r = row(40, y, chunk.map(() => 260), chunk.map(spec), 20);
    o.push(r.svg);
    y += r.h + 16;
  }
  return fin('The eleven areas of law in the specification', [o.join('')], y + 6, [
    'Complying: policies, training, a named manager, audits, expert advice.',
    'Consequences of failure: fines, compensation, court orders,',
    'lost licences or contracts, reputational damage.',
  ]);
}

export const figures = [
  { name: '01-legal-areas', after: '## Legal factors', svg: legal(),
    alt: 'Grid of the eleven areas of law in the specification. Six name an example UK law: employment, Employment Rights Act 1996; equality, Equality Act 2010; company and partnership, Companies Act 2006; health and safety, Health and Safety at Work etc. Act 1974; data protection, Data Protection Act 2018; consumer protection, Consumer Rights Act 2015. The other five are intellectual property, planning, environmental, contract and financial conduct.',
    caption: 'The eleven areas of law in the specification, with an example UK law for six of them.' },
];
