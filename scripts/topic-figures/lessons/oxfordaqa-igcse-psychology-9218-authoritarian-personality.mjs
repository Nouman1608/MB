// Figures for OxfordAQA IGCSE Psychology 9218, Authoritarian Personality. Content is the lesson's own.
import { C, svg, t, panel, arrow } from '../style.mjs';
import { note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-psychology-9218-authoritarian-personality';
const W = 900;

function origin() {
  const o = [];
  const steps = [
    ['1', 'Strict, harsh parenting', 'Demands obedience, severe discipline, conditional love'],
    ['2', 'Hidden hostility', 'Child feels hostile to the parents but cannot show it'],
    ['3', 'Identification', 'Child identifies with the powerful parent, respects authority'],
    ['4', 'Displacement', 'Hostility is displaced onto weaker groups (scapegoats)'],
    ['5', 'Authoritarian personality', 'Adult obeys those above and is harsh to those below'],
  ];
  const x = 50, w = 800, h = 54, gap = 20, y0 = 118;
  steps.forEach(([n, head, desc], i) => {
    const y = y0 + i * (h + gap);
    const last = i === 4;
    o.push(panel(x, y, w, h, last ? C.cream : C.tealLight, last ? C.olive : C.tealDark));
    o.push(`<circle cx="${x + 34}" cy="${y + h / 2}" r="17" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(x + 34, y + h / 2 + 6, n, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + 70, y + 33, head, { size: 18, weight: 700 }));
    o.push(t(x + 360, y + 33, desc, { size: 15, fill: C.muted }));
    if (i < 4) o.push(arrow(x + 34, y + h + 1, x + 34, y + h + gap - 1, { w: 3 }));
  });
  const ny = y0 + 5 * h + 4 * gap + 26;
  const n = note(50, ny, 800, [
    'Adorno et al. (1950): the F-scale measured authoritarian attitudes.',
    'Traits: submission, aggression, conventionalism, rigid thinking, prejudice.',
    ['Elms and Milgram (1966): fully obedient participants scored higher on the F-scale.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 40, 'How an authoritarian personality develops', o.join('\n'));
}

export const figures = [
  {
    name: '01-how-it-develops',
    after: '## Where it comes from: upbringing',
    svg: origin(),
    alt: 'Five-step flow: strict harsh parenting, hidden hostility towards parents, identification with the powerful parent, hostility displaced onto weaker groups, leading to an authoritarian personality that obeys those above and is harsh to those below.',
    caption: 'Adorno’s explanation: harsh parenting leads, through identification and displacement, to an authoritarian personality.',
  },
];
