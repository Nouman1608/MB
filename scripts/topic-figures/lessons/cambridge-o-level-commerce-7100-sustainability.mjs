import { C, svg, panel } from '../style.mjs';
import { tx, rect } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-sustainability';
export const figures = [];

{
  let body = '';
  const col = (x, title, sub, b, a, unit, result1, result2) => {
    let s = panel(x, 110, 270, 360);
    s += tx(x + 135, 146, title, { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
    s += tx(x + 135, 172, sub, { size: 15, anchor: 'middle', fill: C.muted });
    const W = 230;
    s += tx(x + 20, 216, `Before: ${b[0]}`, { size: 17, weight: 600 });
    s += rect(x + 20, 226, W, 40, { fill: '#f3d9c8', edge: C.rust, rx: 5 });
    s += tx(x + 20, 296, `After: ${a[0]}`, { size: 17, weight: 600 });
    s += rect(x + 20, 306, Math.round((W * a[1]) / b[1]), 40, { fill: C.tealLight, edge: C.tealDark, rx: 5 });
    s += rect(x + 20, 372, 230, 78, { fill: C.cream, edge: C.olive, rx: 10 });
    s += tx(x + 135, 404, result1, { size: 19, weight: 700, anchor: 'middle' });
    s += tx(x + 135, 432, result2, { size: 16, anchor: 'middle', fill: C.olive, weight: 600 });
    return s;
  };
  body += col(30, 'Sustainable logistics', 'fuel per week', ['1,600 litres', 1600], ['1,120 litres', 1120], '', 'Saves 480 litres', '20 to 14 loads: a 30% cut');
  body += col(315, 'Water stewardship', 'water to make one T-shirt', ['2,000 litres', 2000], ['1,400 litres', 1400], '', 'Saves 600 litres', 'a 30% reduction');
  body += col(600, 'Fewer returns', '10,000 orders a month', ['800 returns (8%)', 800], ['500 returns (5%)', 500], '', '300 fewer returns', '300 × $9 = $2,700 saved');
  body += rect(30, 490, 840, 60, { fill: C.mustard, edge: C.ink });
  body += tx(450, 527, 'Actions usually cost money now but can save money and improve reputation later.', { size: 17, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-sustainability-savings',
    svg: svg(900, 575, 'Three sustainability actions in numbers', body),
    alt: 'Three before-and-after bar pairs. Sustainable logistics cuts fuel from 1,600 litres to 1,120 litres a week, saving 480 litres or 30%. Water stewardship cuts the water for one T-shirt from 2,000 litres to 1,400 litres, a 30% reduction. Fewer returns cut 800 returns (8%) to 500 (5%) of 10,000 orders, 300 fewer returns saving 300 times $9, which is $2,700.',
    caption: 'Each action saves resources or money; the saving is the before value minus the after value.',
    after: '## 6.1.2 Actions to improve sustainability',
  });
}
