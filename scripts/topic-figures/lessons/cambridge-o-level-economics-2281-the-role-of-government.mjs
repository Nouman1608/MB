// Figure for Cambridge O Level Economics 2281, The role of government (4.1): local, national, international.
import { C, svg, t, lbox, note, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-the-role-of-government';

function levels() {
  const o = [];
  const cols = [
    ['Local', C.tealLight, C.tealDark, ['Waste collection,', 'local roads, parks', 'Planning permission', 'and licences'], ['One area:', 'blocked drains, a', 'dangerous junction']],
    ['National', C.cream, C.olive, ['Law and defence', 'Health and education', 'Competition and safety law', 'Taxes and benefits', 'Managing the economy'], ['One rule everywhere:', 'food safety, defence,', 'a recession']],
    ['International', BLUE, C.blue, ['Trade agreements', 'WTO, IMF, World Bank', 'Climate, pollution,', 'fish stocks, disease', 'Aid'], ['Problems that cross', 'borders: a shared river,', 'climate, trade barriers']],
  ];
  cols.forEach(([head, fill, edge, roles, best], i) => {
    const x = 30 + i * 290;
    o.push(lbox(x, 96, 270, 380, head, [], { fill, edge, hsize: 24 }));
    o.push(t(x + 16, 168, 'Typical roles', { size: 15, weight: 700, fill: C.muted }));
    roles.forEach((l, k) => o.push(t(x + 16, 194 + k * 24, l, { size: 16 })));
    o.push(t(x + 16, 340, 'Best suited to', { size: 15, weight: 700, fill: C.muted }));
    best.forEach((l, k) => o.push(t(x + 16, 366 + k * 24, l, { size: 16, weight: 700, fill: edge })));
  });
  const n = note(30, 500, 840, [
    'Many problems need more than one level working together.',
    ['A factory polluting a river that flows into a neighbouring country: the council inspects, the national', { fill: C.tealDark }],
    ['government sets a legal limit, and the two countries agree joint limits.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 36, 'The role of government: local, national, international', o.join('\n'));
}

export const figures = [
  { name: '01-three-levels', after: '## The role locally', svg: levels(),
    alt: 'Three columns for the levels of government. Local government: waste collection, local roads, parks, planning permission and licences; best suited to problems in one area. National government: law and defence, health and education, competition and safety law, taxes and benefits, managing the economy; best suited to problems needing one rule everywhere. International: trade agreements, the World Trade Organization, International Monetary Fund and World Bank, agreements on climate, pollution, fish stocks and disease, and aid; best suited to problems that cross borders.',
    caption: 'Match the level of government to the problem; many problems need all three.' },
];
