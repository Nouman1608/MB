import { C, svg, panel } from '../style.mjs';
import { tx, rect } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-advertising';
export const figures = [];

{
  let body = '';
  const card = (y, name, cost, people, each, w, fill, edge) => {
    let s = panel(30, y, 840, 150);
    s += tx(54, y + 38, name, { size: 22, weight: 700, fill: edge });
    s += tx(54, y + 72, `$${cost} ÷ ${people} people`, { size: 19, fill: C.muted });
    s += rect(54, y + 92, w, 38, { fill, edge: C.ink, sw: 2.5, rx: 6 });
    s += tx(54 + w + 14, y + 120, `$${each} each`, { size: 26, weight: 700 });
    return s;
  };
  body += card(110, 'Television', '12,000', '400,000', '0.03', 300, C.tealLight, C.tealDark);
  body += card(280, 'Social media', '3,000', '150,000', '0.02', 200, C.cream, C.olive);
  body += rect(30, 450, 840, 96, { fill: C.mustard, edge: C.ink });
  body += tx(450, 490, 'Cost per person = total cost ÷ number of people reached', { size: 21, weight: 700, anchor: 'middle' });
  body += tx(450, 524, 'Social media costs $0.01 less per person; television reaches more people.', { size: 17, anchor: 'middle', weight: 600 });
  figures.push({
    name: '01-cost-per-person',
    svg: svg(900, 570, 'Which medium costs less per person?', body),
    alt: 'Two bars compare cost per person reached. Television: $12,000 divided by 400,000 people is $0.03 each. Social media: $3,000 divided by 150,000 people is $0.02 each.',
    caption: 'Divide the cost by the number of people reached to compare media.',
    after: '## 5.1.2 Traditional and digital media',
  });
}
