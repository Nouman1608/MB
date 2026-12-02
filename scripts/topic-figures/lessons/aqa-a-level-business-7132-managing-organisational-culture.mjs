// Figures for AQA A-level Business 7132, 3.10.2 Managing organisational culture (Handy's four cultures).
import { C, svg, box, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-managing-organisational-culture';

function handy() {
  const o = [];
  const cards = [
    ['Power culture: spider’s web', ['Central leader; quick, personal decisions', 'Strength: fast; decisive', 'Weakness: depends on one person; fear of challenge'], 'rust'],
    ['Role culture: Greek temple', ['Roles, rules, procedures; authority from position', 'Strength: stable; clear; compliant', 'Weakness: slow to change; little initiative'], 'blue'],
    ['Task culture: net', ['Project teams; expertise gives power', 'Strength: flexible; innovative; motivating', 'Weakness: hard to control; costly duplication'], 'teal'],
    ['Person culture: cluster of stars', ['Individuals’ needs come first', 'Strength: attracts specialists; autonomy', 'Weakness: hard to co-ordinate or change'], 'cream'],
  ];
  cards.forEach(([title, body, tone], i) => {
    const x = 40 + (i % 2) * 430, y = 110 + Math.floor(i / 2) * 180;
    o.push(box(x, y, 410, { title, body, tone, h: 160, anchor: 'start', size: 16 }).svg);
  });
  return fin('Handy’s four cultures', o, 470, [
    'No culture is best in all conditions: match it to the setting.',
    'Large firms usually contain a mix, and subcultures can differ by department.',
  ]);
}

export const figures = [
  { name: '01-handy-four-cultures', after: '## Handy\'s four cultures', svg: handy(),
    alt: 'Handy’s four cultures. Power culture, a spider’s web: central leader, fast but depends on one person. Role culture, a Greek temple: roles and rules, stable but slow to change. Task culture, a net: project teams, flexible but hard to control. Person culture, a cluster of stars: individuals first, attracts specialists but hard to co-ordinate.',
    caption: 'Handy’s four cultures: features, strength and weakness.' },
];
