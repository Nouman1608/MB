// Figure for AQA GCSE Economics 8136, Globalisation benefits and drawbacks (3.2.4.4). Causes, features and interdependence as in the lesson.
import { C, svg } from '../style.mjs';
import { card, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-globalisation-benefits-and-drawbacks';

function chain() {
  const o = [];
  const y0 = 100;
  const c1 = card(20, y0, 290, { title: 'New technology', body: ['Transport: container ships cut the cost of moving goods.', 'Communications: a UK firm can manage a factory abroad in real time.', 'Digital services: supplied from another country with no transport.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 });
  const c2 = card(20, y0 + c1.h + 16, 290, { title: 'Multinational companies', body: ['Locate each stage of production where it is cheapest or most efficient.', 'Invest in factories and offices abroad.', 'Sell global brands.'], fill: C.cream, edge: C.olive, tsize: 19, bsize: 15 });
  const c3 = card(20, y0 + c1.h + c2.h + 32, 290, { title: 'Other factors', body: ['Lower trade barriers, emerging economies with low labour costs, and easier movement of money.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 });
  o.push(c1.svg, c2.svg, c3.svg);
  const total = c1.h + c2.h + c3.h + 32;
  const f = card(380, y0, 240, { title: 'Features', body: ['More international trade', 'International supply chains', 'Foreign direct investment (FDI)', 'Movement of capital', 'Movement of labour', 'Global brands and shared culture'], fill: '#dfe9f6', edge: C.blue, tsize: 20, bsize: 16, pgap: 10 });
  const fy = y0 + (total - f.h) / 2;
  o.push(card(380, fy, 240, { title: 'Features', body: ['More international trade', 'International supply chains', 'Foreign direct investment (FDI)', 'Movement of capital', 'Movement of labour', 'Global brands and shared culture'], fill: '#dfe9f6', edge: C.blue, tsize: 20, bsize: 16, pgap: 10 }).svg);
  const r = card(690, y0, 190, { title: 'Interdependent economies', body: ['What happens in one economy affects others.', 'A recession, natural disaster or blocked shipping route in one place can raise prices and cut output far away.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15 });
  const ry = y0 + (total - r.h) / 2;
  o.push(card(690, ry, 190, { title: 'Interdependent economies', body: ['What happens in one economy affects others.', 'A recession, natural disaster or blocked shipping route in one place can raise prices and cut output far away.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15 }).svg);
  o.push(arrow(314, y0 + total / 2, 376, y0 + total / 2, { w: 4 }));
  o.push(arrow(624, y0 + total / 2, 686, y0 + total / 2, { w: 4 }));
  return svg(W, y0 + total + 40, 'Causes and features of globalisation', o.join('\n'));
}

export const figures = [{
  name: '01-causes-features',
  after: '## Why has globalisation grown?',
  svg: chain(),
  alt: 'Diagram: new technology, multinational companies and other factors lead to the features of globalisation, which leave economies interdependent.',
  caption: 'Technology, multinational companies and lower barriers drive globalisation, which makes economies interdependent.',
}];
