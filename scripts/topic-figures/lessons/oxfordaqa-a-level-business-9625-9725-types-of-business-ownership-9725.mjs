import { C, svg } from '../style.mjs';
import { tx, rect, pill, para, line, harrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-types-of-business-ownership-9725';
export const figures = [];

{
  let b = '';
  const forms = [
    ['Sole trader', 'Full control, keeps all profit', 'Unlimited liability; limited finance'],
    ['Partnership', 'More capital and skills; shared workload', 'Usually unlimited liability; disagreements'],
    ['Ltd', 'Limited liability; private share sales', 'Published accounts; cannot sell shares to the public'],
    ['plc', 'Large sums from public share issues', 'Loss of control; takeover risk; short-term pressure'],
  ];
  forms.forEach(([n, plus, minus], i) => {
    const x = 30 + i * 220;
    b += rect(x, 115, 180, 240, { fill: C.panel, edge: C.ink, rx: 14 });
    b += tx(x + 90, 150, n, { size: 22, weight: 700, anchor: 'middle' });
    b += para(x + 12, 184, 'Plus: ' + plus, 158, { size: 15, fill: C.tealDark, weight: 600 });
    b += para(x + 12, 270, 'Minus: ' + minus, 158, { size: 15, fill: C.rust, weight: 600 });
    if (i < 3) b += harrow(x + 184, x + 216, 235);
  });
  const reasons = ['Skills and capital', 'Limit liability', 'Major expansion finance'];
  reasons.forEach((r, i) => {
    const gx = 30 + i * 220 + 200;
    b += line(gx, 242, gx, 380, { w: 2, color: C.rockDark, dash: '4 5' });
    b += pill(gx - 100, 380, 200, 44, r, { fill: C.cream, edge: C.olive, size: 16, rx: 10 });
  });
  b += rect(30, 450, 840, 70, { fill: C.tealLight, edge: C.tealDark, rx: 12 });
  b += tx(50, 480, 'Social enterprise', { size: 19, weight: 700 });
  b += tx(50, 506, 'Plus: social aim attracts support.   Minus: harder to attract profit-seeking investors.', { size: 16, weight: 600 });
  figures.push({
    name: '01-five-forms',
    svg: svg(900, 550, 'The five forms of business', b),
    alt: 'Four boxes in a row joined by arrows: sole trader, partnership, Ltd and plc, each with a key advantage and disadvantage. Sole trader: full control and all profit, but unlimited liability and limited finance. Partnership: more capital and skills, but usually unlimited liability and disagreements. Ltd: limited liability, but published accounts and no public share sales. plc: large sums from public share issues, but loss of control and takeover risk. Labels mark why firms move up: skills and capital, to limit liability, and for major expansion finance. A strip covers social enterprise.',
    caption: 'The five forms of business with a key advantage and disadvantage each, and the usual reason for changing form.',
    after: '## Comparing the forms of business',
  });
}
