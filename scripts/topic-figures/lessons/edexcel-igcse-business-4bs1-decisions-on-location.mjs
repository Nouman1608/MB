// Edexcel IGCSE Business 4BS1, Decisions on location: the factors in 1.4.1.
import { C, svg, t, card, text, pill, body } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-decisions-on-location';

function factors() {
  const o = [];
  o.push(pill(300, 115, 300, 46, 'Location decision', { color: 'blue', size: 20 }));
  const items = [
    ['Market', 'Nearness to customers'],
    ['Labour', 'Workers with the right skills'],
    ['Materials', 'Nearness to suppliers of inputs'],
    ['Competitors', 'Clusters, or away from rivals'],
    ['Nature of the activity', 'The site the activity requires'],
    ['The internet', 'E-commerce and/or fixed premises'],
    ['Legal controls', 'Away from restricted areas'],
    ['Trade blocs', 'Inside the bloc of the main market'],
  ];
  items.forEach(([n, d], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    o.push(card(30 + col * 430, 185 + row * 100, 410, 86, n, [d], { color: i < 4 ? 'teal' : 'sand', size: 17, tsize: 19, top: 30, lh: 25 }));
  });
  o.push(text(30, 625, ['The nature of the activity decides which factor matters most:', 'name it, then explain why it outweighs the others.'], { size: 17, fill: C.muted, lh: 26 }));
  return svg(900, 680, 'Factors that influence where a business locates', body(o));
}

export const figures = [
  { name: '01-location-factors', after: '## 1. Which factor matters most?', svg: factors(),
    alt: 'Eight location factors. Market: nearness to customers. Labour: workers with the right skills. Materials: nearness to suppliers of inputs. Competitors: clusters, or away from rivals. Nature of the activity: the site the activity requires. The internet: e-commerce and/or fixed premises. Legal controls: away from restricted areas. Trade blocs: inside the bloc of the main market. The nature of the activity decides which factor matters most.',
    caption: 'The factors named in 1.4.1; the nature of the activity decides which one matters most.' },
];
