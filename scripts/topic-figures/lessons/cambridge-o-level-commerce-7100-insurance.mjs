import { C, svg } from '../style.mjs';
import { tx, rect, pill, harrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-insurance';
export const figures = [];

{
  let body = '';
  body += rect(30, 130, 250, 190, { fill: C.tealLight, edge: C.tealDark });
  body += tx(155, 168, 'Premiums in', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark });
  body += tx(155, 208, '1,000 shops', { size: 19, anchor: 'middle' });
  body += tx(155, 238, '× $300', { size: 19, anchor: 'middle' });
  body += tx(155, 288, '= $300,000', { size: 24, weight: 700, anchor: 'middle' });
  body += harrow(286, 332, 225, { w: 4 });
  body += rect(340, 130, 220, 190, { fill: C.mustard, edge: C.ink, sw: 3 });
  body += tx(450, 190, 'Insurer’s', { size: 22, weight: 700, anchor: 'middle' });
  body += tx(450, 218, 'pool of money', { size: 22, weight: 700, anchor: 'middle' });
  body += tx(450, 268, 'Many pay in,', { size: 17, anchor: 'middle' });
  body += tx(450, 292, 'few claim', { size: 17, anchor: 'middle' });
  body += harrow(566, 612, 225, { w: 4 });
  body += rect(620, 130, 250, 190, { fill: '#f3d9c8', edge: C.rust });
  body += tx(745, 168, 'Claims out', { size: 21, weight: 700, anchor: 'middle', fill: C.rust });
  body += tx(745, 208, '12 claims', { size: 19, anchor: 'middle' });
  body += tx(745, 238, '× $20,000', { size: 19, anchor: 'middle' });
  body += tx(745, 288, '= $240,000', { size: 24, weight: 700, anchor: 'middle' });
  body += `<path d="M450,326 L450,356" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
  body += rect(250, 362, 400, 100, { fill: C.cream, edge: C.olive, sw: 3 });
  body += tx(450, 398, '300,000 − 240,000 = $60,000', { size: 22, weight: 700, anchor: 'middle' });
  body += tx(450, 430, 'left for running costs and profit', { size: 18, anchor: 'middle', fill: C.olive, weight: 600 });
  body += tx(450, 502, 'No single shop could afford a $20,000 loss alone; sharing the cost means each pays only $300.', { size: 17, anchor: 'middle', fill: C.muted });
  figures.push({
    name: '01-pooling',
    svg: svg(900, 530, 'How pooling works', body),
    alt: 'An insurer covers 1,000 shops that each pay a $300 premium, giving $300,000 into the pool. 12 claims of $20,000 each pay out $240,000. The $60,000 left covers running costs and profit.',
    caption: 'Many customers pay small premiums into a fund that pays the few who suffer a loss.',
    after: '## 5.3.3 How enterprises make use of insurance',
  });
}
