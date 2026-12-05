// Ansoff's matrix with the Halden Ice Cream options placed in their quadrants.
import { C, t, fin, matrix2 } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-ansoffs-matrix';

function build() {
  const m = matrix2(110, ['Existing products', 'New products'], ['Existing markets', 'New markets'], [
    [
      { title: 'Market penetration', body: ['Promotions, advertising, loyalty schemes, wider distribution, taking over a rival.', 'Halden A: £250,000 for £60,000 a year; payback 4.2 years.'], tone: 'teal' },
      { title: 'Product development', body: ['New models, improved versions, range extensions, complementary services.', 'Halden C: £220,000 for £80,000 a year; payback 2.75 years.'], tone: 'teal' },
    ],
    [
      { title: 'Market development', body: ['New regions or countries, new segments, new uses.', 'Halden B: £180,000 for £75,000 a year; payback 2.4 years.'], tone: 'teal' },
      { title: 'Diversification', body: ['Related (shares skills or customers; includes backward and forward vertical) or unrelated.', 'Halden D, related: £400,000 for £110,000 a year; payback 3.6 years.'], tone: 'teal' },
    ],
  ], { ch: 190, cw: 340, labelW: 120, x0: 40 });
  const y = 110 + m.h + 24;
  return fin('Ansoff\'s matrix: Halden Ice Cream options', [m.svg], y, [
    'B and C together cost £400,000 and add £155,000 a year (target £150,000).',
    'Risk rises with distance from what the business already knows.',
    'Halden has £400,000 to invest and wants £150,000 extra profit.',
  ]);
}

export const figures = [
  { name: '01-matrix-halden', after: '## Worked example: a recommendation using figures', svg: build(),
    alt: 'Ansoff matrix with existing and new products across and existing and new markets down. Market penetration (existing products, existing markets): Halden option A costs 250,000 pounds for 60,000 a year, payback 4.2 years. Product development (new products, existing markets): option C costs 220,000 for 80,000 a year, payback 2.75 years. Market development (existing products, new markets): option B costs 180,000 for 75,000 a year, payback 2.4 years. Diversification (new products, new markets): option D, related, costs 400,000 for 110,000 a year, payback 3.6 years. Options B and C together cost 400,000 and add 155,000 a year.',
    caption: 'Ansoff\'s matrix: the four Halden Ice Cream options sit in the four quadrants, and B plus C meets the £150,000 profit target.' },
];
