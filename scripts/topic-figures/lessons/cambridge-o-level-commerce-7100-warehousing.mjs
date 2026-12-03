import { C, svg, panel } from '../style.mjs';
import { tx, rect, pill, para, harrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-warehousing';
export const figures = [];

{
  let body = '';
  // suppliers
  body += tx(115, 148, 'Many suppliers', { size: 19, weight: 700, anchor: 'middle' });
  for (let i = 0; i < 3; i++) body += pill(30, 170 + i * 66, 170, 50, 'Supplier', { fill: C.tealLight, size: 17 });
  body += harrow(206, 246, 290, { w: 4 });
  // RDC
  body += rect(254, 120, 392, 340, { fill: C.cream, edge: C.olive, sw: 3 });
  body += tx(450, 156, 'Regional distribution centre', { size: 21, weight: 700, anchor: 'middle', fill: C.olive });
  body += tx(450, 182, 'combines goods from many suppliers', { size: 16, anchor: 'middle', fill: C.muted });
  const chip = (y, head, d) => rect(274, y, 352, 76, { fill: C.panel, edge: C.panelEdge, rx: 10 }) + tx(292, y + 30, head, { size: 18, weight: 700 }) + tx(292, y + 56, d, { size: 16, fill: C.muted });
  body += chip(204, 'Cold storage', 'fruit, dairy, frozen: right temperature');
  body += chip(290, 'Automated sorting', 'scanners and conveyors send items to bays');
  body += chip(376, 'Voice picking', 'headsets for items picked by hand');
  body += harrow(652, 692, 290, { w: 4 });
  // shops
  body += rect(700, 190, 170, 200, { fill: C.mustard, edge: C.ink, sw: 3 });
  body += tx(785, 240, '60 shops', { size: 24, weight: 700, anchor: 'middle' });
  body += tx(785, 280, 'one mixed', { size: 17, anchor: 'middle' });
  body += tx(785, 304, 'delivery each', { size: 17, anchor: 'middle' });
  body += tx(785, 346, 'instead of', { size: 16, anchor: 'middle', fill: C.muted });
  body += tx(785, 368, 'dozens', { size: 16, anchor: 'middle', fill: C.muted });
  // gains / loses
  body += rect(30, 484, 410, 96, { fill: C.tealLight, edge: C.tealDark });
  body += tx(50, 516, 'Gains', { size: 19, weight: 700, fill: C.tealDark });
  body += tx(50, 546, 'Lower transport and labour costs,', { size: 17 }) + tx(50, 568, 'fewer errors, better availability', { size: 17 });
  body += rect(460, 484, 410, 96, { fill: '#f3d9c8', edge: C.rust });
  body += tx(480, 516, 'Loses', { size: 19, weight: 700, fill: C.rust });
  body += tx(480, 546, 'Flexibility if the system fails;', { size: 17 }) + tx(480, 568, 'must pay for expensive equipment', { size: 17 });
  figures.push({
    name: '01-supermarket-rdc',
    svg: svg(900, 605, 'A supermarket chain’s regional distribution centre', body),
    alt: 'Goods from many suppliers arrive at a regional distribution centre, which has cold storage for fruit, dairy and frozen foods, automated sorting with scanners and conveyors, and voice picking with headsets. Mixed loads then go to 60 shops, one delivery each instead of dozens. The chain gains lower transport and labour costs, fewer errors and better availability, but loses flexibility if the system fails and must pay for expensive equipment.',
    caption: 'One distribution centre combines, stores, sorts and delivers for all 60 shops.',
    after: '## Case study: a supermarket chain',
  });
}
