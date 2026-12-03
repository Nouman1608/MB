// IB DP ESS 1.1 Perspectives: the EVS as a system and the ecocentric-technocentric spectrum. Facts common to the study guide and the revision notes.
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-1-1';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 190));
  o.push(head(450, 140, 'An environmental value system (EVS) works as a system'));
  o.push(box(40, 160, 290, 90, [['Inputs', { weight: 700 }], 'upbringing, religion, culture,', 'education, media, peers,', 'income, experience'], { fill: F.teal, size: 16, lh: 21 }));
  o.push(arr(334, 205, 366, 205));
  o.push(box(370, 170, 160, 70, [['Process', { weight: 700 }], 'values'], { fill: F.cream, size: 17 }));
  o.push(arr(534, 205, 566, 205));
  o.push(box(570, 160, 290, 90, [['Outputs', { weight: 700 }], 'decisions, votes, purchases,', 'lifestyles, arguments'], { fill: F.teal, size: 16, lh: 22 }));
  o.push(t(450, 280, 'New inputs (a disaster, a documentary, a new job) can change the outputs.', { size: 16, fill: C.muted, anchor: 'middle' }));

  o.push(panel(20, 320, 860, 330));
  o.push(head(450, 350, 'The spectrum of environmental value systems'));
  const cols = [
    { x: 40, name: 'Ecocentric', sub: 'nature-centred', fill: F.teal },
    { x: 320, name: 'Anthropocentric', sub: 'people-centred', fill: F.cream },
    { x: 600, name: 'Technocentric', sub: 'technology-centred', fill: F.rose },
  ];
  for (const c of cols) o.push(box(c.x, 370, 260, 56, [[c.name, { weight: 700 }], c.sub], { fill: c.fill, size: 18, lh: 24 }));
  o.push(box(40, 440, 260, 62, [['Deep ecologists', { weight: 700 }], 'nature first'], { size: 16, lh: 22 }));
  o.push(box(40, 512, 260, 84, [['Self-reliance soft ecologists', { weight: 700, size: 15 }], 'small local communities'], { size: 16, lh: 24 }));
  o.push(box(320, 440, 260, 84, [['Environmental managers', { weight: 700 }], 'regulate and manage for', 'long-term human benefit'], { size: 16, lh: 22 }));
  o.push(box(600, 440, 260, 84, [['Cornucopians', { weight: 700 }], 'technology and markets', 'overcome limits'], { size: 16, lh: 22 }));
  o.push(t(450, 628, 'Most people sit between positions and may shift from issue to issue.', { size: 16, fill: C.muted, anchor: 'middle' }));
  return svg(900, 670, 'Environmental value systems', o.join('\n'), 'From inputs and values to the ecocentric to technocentric spectrum');
}

export const figures = [
  { name: '01-evs-spectrum', after: '## The spectrum in policy terms', svg: fig(),
    alt: 'Top panel: an environmental value system drawn as a system, with inputs (upbringing, religion, culture, education, media, peers, income, experience) leading to a process box labelled values, which leads to outputs (decisions, votes, purchases, lifestyles, arguments). Bottom panel: three columns for ecocentric, anthropocentric and technocentric positions, with deep ecologists and self-reliance soft ecologists under ecocentric, environmental managers under anthropocentric and cornucopians under technocentric.',
    caption: 'An environmental value system turns inputs into outputs through values, and its positions run from ecocentric to technocentric.' },
];
