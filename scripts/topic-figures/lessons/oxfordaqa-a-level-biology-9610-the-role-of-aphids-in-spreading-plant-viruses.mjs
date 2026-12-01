// Figure for OxfordAQA A-level Biology 9610 The role of aphids in spreading plant viruses (3.2.9): the transmission chain.
import { C, svg } from '../style.mjs';
import { note } from '../shapes.mjs';
import { wbox } from './_oaqa-bio-helpers.mjs';
import { arrow } from '../style.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-the-role-of-aphids-in-spreading-plant-viruses';
const W = 900;

function fig() {
  const o = [];
  const steps = [
    ['1 Infected plant', 'Aphid feeds; virus particles enter its stylets and gut'],
    ['2 Aphid moves', 'It walks, or flies if it is a winged female'],
    ['3 Healthy plant', 'Stylets enter the phloem and virus is introduced'],
    ['4 Spread inside', 'Virus is carried in the phloem sap around the plant'],
    ['5 Symptoms', 'Host cells replicate the virus and symptoms appear'],
  ];
  const w = 150, gap = 17.5, h = 190, y = 110;
  steps.forEach(([hd, body], i) => {
    const x = 40 + i * (w + gap);
    const fill = [C.tealLight, C.cream, C.tealLight, C.cream, '#f6e3d6'][i];
    const edge = [C.tealDark, C.olive, C.tealDark, C.olive, C.rust][i];
    wbox(o, x, y, w, h, hd, body, 16, fill, edge, { size: 15 });
    if (i < 4) o.push(arrow(x + w + 1, y + h / 2, x + w + gap - 1, y + h / 2, { w: 3 }));
  });
  const n = note(40, 340, 820, [
    'Winged females spread viruses over distance',
    ['They migrate to new host plants and start colonies, reaching other parts of a field or other fields.', { fill: C.tealDark }],
    'Phloem sap is under high pressure, so it is forced up the stylets into the aphid gut.',
  ]);
  o.push(n.svg);
  return svg(W, 340 + n.height + 40, 'How an aphid passes a virus to a healthy plant', o.join('\n'));
}

export const figures = [
  { name: '01-transmission-chain', after: '## From one plant to the next', svg: fig(),
    alt: 'Five boxes in a row show how an aphid spreads a plant virus. 1 Infected plant: the aphid feeds and virus particles enter its stylets and gut. 2 The aphid moves, walking or flying if it is a winged female. 3 Healthy plant: the stylets enter the phloem and the virus is introduced. 4 Spread inside: the virus is carried in the phloem sap around the plant. 5 Symptoms: host cells replicate the virus and symptoms appear. A panel says winged females migrate to new host plants and start colonies, spreading the virus over longer distances, and that phloem sap is under high pressure so it is forced into the aphid gut.',
    caption: 'Aphids pass virus particles from an infected plant into the phloem of a healthy one.' },
];
