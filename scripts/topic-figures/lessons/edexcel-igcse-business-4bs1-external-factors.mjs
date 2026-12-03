// Edexcel IGCSE Business 4BS1, External factors: from factor to decision (1.7.1).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-external-factors';

function table() {
  const o = [];
  o.push(t(190, 128, 'What changes', { size: 18, weight: 700, fill: C.muted }));
  o.push(t(550, 128, 'Decisions it can lead to', { size: 18, weight: 700, fill: C.muted }));
  const rows = [
    ['Social', ['Tastes, lifestyles, age make-up', 'of the population, ethics'], ['New or changed products,', 'new target markets'], 'teal'],
    ['Technological', ['New equipment, software and', 'ways to sell and communicate'], ['Automation, online selling,', 'retraining staff'], 'blue'],
    ['Environmental', ['Concern about pollution, waste,', 'resources and climate'], ['Greener packaging,', 'energy saving'], 'sand'],
    ['Political', ['Government policies on tax,', 'spending, laws and trade; elections'], ['Location, pricing, timing of', 'investment, entering a country'], 'rust'],
  ];
  rows.forEach(([f, what, dec, col], i) => {
    const y = 145 + i * 115;
    o.push(pill(30, y + 30, 150, 44, f, { color: col, size: 17 }));
    o.push(card(190, y, 330, 104, what.slice(0, 0), [], { color: 'white' }));
    o.push(t(206, y + 42, what[0], { size: 16 }), t(206, y + 70, what[1], { size: 16 }));
    o.push(right(522, 546, y + 52, C.ink));
    o.push(card(550, y, 320, 104, [], [], { color: 'white' }));
    o.push(t(566, y + 42, dec[0], { size: 16 }), t(566, y + 70, dec[1], { size: 16 }));
  });
  o.push(text(30, 645, ['A complete point has three links: the factor, its effect on the business', '(cost, demand, reputation, risk), and the decision.'], { size: 17, fill: C.muted, lh: 26 }));
  return svg(900, 700, 'External factors: from factor to decision', body(o));
}

export const figures = [
  { name: '01-factor-to-decision', after: '## 1. From factor to decision', svg: table(),
    alt: 'Four rows linking an external factor to what changes and the decisions it can lead to. Social: tastes, lifestyles, age make-up of the population and ethics, leading to new or changed products and new target markets. Technological: new equipment, software and ways to sell and communicate, leading to automation, online selling and retraining staff. Environmental: concern about pollution, waste, resources and climate, leading to greener packaging and energy saving. Political: government policies on tax, spending, laws and trade, and elections, leading to location, pricing, timing of investment and entering a country. A complete point has three links: the factor, its effect on the business, and the decision.',
    caption: 'The four external factors in 1.7.1: what changes and the decisions each can lead to.' },
];
