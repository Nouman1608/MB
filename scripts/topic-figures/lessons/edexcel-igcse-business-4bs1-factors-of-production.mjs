// Edexcel IGCSE Business 4BS1, Factors of production: the four factors and capital- or labour-intensive activities (5.3.1).
import { C, svg, t, card, text, pill, body } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-factors-of-production';

function factors() {
  const o = [];
  const f = [
    ['Land', ['Natural resources and the', 'sites a business uses'], 'teal'],
    ['Labour', ['People’s physical and mental', 'effort and skills'], 'teal'],
    ['Capital', ['Man-made resources: equipment,', 'machinery, vehicles, tools, software'], 'sand'],
    ['Enterprise', ['Organises the other factors,', 'makes decisions, takes the risk'], 'sand'],
  ];
  f.forEach(([n, d, c], i) => o.push(card(30 + (i % 2) * 430, 125 + Math.floor(i / 2) * 125, 410, 112, n, d, { color: c, size: 17, tsize: 20, lh: 25, top: 32 })));
  o.push(text(30, 395, ['They work together and can partly replace one another.', 'Here, capital means equipment and technology, not money.'], { size: 17, fill: C.muted, lh: 26 }));
  o.push(card(30, 440, 410, 170, 'Capital-intensive', [
    'A high proportion of capital', 'relative to labour: machinery and', 'technology are a large part of costs',
  ], { color: 'blue', size: 17, lh: 27 }));
  o.push(card(460, 440, 410, 170, 'Labour-intensive', [
    'A high proportion of labour', 'relative to capital: wages are a', 'large part of costs',
  ], { color: 'rust', size: 17, lh: 27 }));
  o.push(text(30, 645, ['Judge from the balance of costs, not from the size of the business.'], { size: 17, fill: C.muted }));
  return svg(900, 680, 'The four factors of production', body(o));
}

export const figures = [
  { name: '01-four-factors', after: '## The four factors as a system', svg: factors(),
    alt: 'Four factors of production. Land: natural resources and the sites a business uses. Labour: people’s physical and mental effort and skills. Capital: man-made resources such as equipment, machinery, vehicles, tools and software. Enterprise: organises the other factors, makes decisions and takes the risk. They work together and can partly replace one another; capital here means equipment and technology, not money. Capital-intensive: a high proportion of capital relative to labour. Labour-intensive: a high proportion of labour relative to capital. Judge from the balance of costs, not the size of the business.',
    caption: 'The four factors of production, and the two ways of mixing them: capital-intensive and labour-intensive.' },
];
