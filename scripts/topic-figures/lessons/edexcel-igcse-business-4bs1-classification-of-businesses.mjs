// Edexcel IGCSE Business 4BS1, Classification of businesses: the three sectors and the chain of production (1.3.1).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-classification-of-businesses';

function chain() {
  const o = [];
  const lay = (x, name, word, ex, color) => o.push(card(x, 130, 250, 310, name, [
    ...word, '', ['Examples:', { weight: 700 }], ...ex,
  ], { color, size: 16, lh: 25, tsize: 22 }));
  lay(30, 'Primary', ['Extracting raw materials', 'from the earth'], ['Farming, fishing,', 'forestry, mining,', 'quarrying, oil drilling'], 'teal');
  lay(325, 'Secondary', ['Converting raw materials', 'into finished or', 'semi-finished goods'], ['Manufacturing, food', 'processing, construction,', 'refining'], 'sand');
  lay(620, 'Tertiary', ['Provision of a wide', 'variety of services'], ['Retail, transport, banking,', 'insurance, tourism,', 'education, repairs'], 'blue');
  o.push(right(282, 321, 285, C.ink), right(577, 616, 285, C.ink));
  o.push(card(30, 470, 840, 150, 'Classify the activity, not the product', [
    'A farm that grows wheat is primary; the bakery that makes bread',
    'is secondary; the shop that sells the bread is tertiary.',
  ], { color: 'white', size: 17, lh: 28 }));
  return svg(900, 650, 'The three sectors: primary, secondary, tertiary', body(o));
}

export const figures = [
  { name: '01-sectors-chain', after: '## 2. The chain of production', svg: chain(),
    alt: 'Three boxes joined by arrows. Primary: extracting raw materials from the earth; examples farming, fishing, forestry, mining, quarrying, oil drilling. Secondary: converting raw materials into finished or semi-finished goods; examples manufacturing, food processing, construction, refining. Tertiary: provision of a wide variety of services; examples retail, transport, banking, insurance, tourism, education, repairs. Below: classify the activity, not the product. A farm that grows wheat is primary, the bakery that makes bread is secondary, the shop that sells it is tertiary.',
    caption: 'Goods usually pass from primary to secondary to tertiary; classify the activity, not the product.' },
];
