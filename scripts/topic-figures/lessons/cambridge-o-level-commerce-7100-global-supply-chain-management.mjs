import { C, svg, panel } from '../style.mjs';
import { tx, rect, pill, para, harrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-global-supply-chain-management';
export const figures = [];

{
  let body = '';
  const chain = (y, head, items, fill, edge, note) => {
    let s = panel(30, y, 840, 150) + tx(54, y + 34, head, { size: 20, weight: 700, fill: edge });
    const n = items.length, gap = 40, w = Math.floor((780 - gap * (n - 1)) / n);
    items.forEach((it, i) => {
      const x = 60 + i * (w + gap);
      s += pill(x, y + 54, w, 48, it, { fill, edge: C.ink, size: 17 });
      if (i < n - 1) s += harrow(x + w + 4, x + w + gap - 4, y + 78, { w: 3 });
    });
    s += tx(54, y + 132, note, { size: 16, fill: C.muted });
    return s;
  };
  body += chain(110, 'Simple chain', ['Supplier', 'Manufacturer', 'Consumer'], C.tealLight, C.tealDark, 'Few links; lower added cost.');
  body += chain(280, 'Complex chain', ['Supplier', 'Agent', 'Wholesaler', 'Retailer', 'Consumer'], C.cream, C.olive, 'Many links; each link adds cost but does a job.');

  body += tx(450, 480, 'Three parts of global supply chain management', { size: 20, weight: 700, anchor: 'middle' });
  const part = (x, head, d1, d2, fill, edge) =>
    rect(x, 498, 270, 110, { fill, edge }) + tx(x + 135, 532, head, { size: 20, weight: 700, anchor: 'middle', fill: edge }) +
    tx(x + 135, 562, d1, { size: 16, anchor: 'middle' }) + tx(x + 135, 584, d2, { size: 16, anchor: 'middle' });
  body += part(30, 'Upstream', 'Suppliers and activities', 'before the business', C.tealLight, C.tealDark);
  body += part(315, 'The enterprise', 'The business itself, turning', 'inputs into products', C.mustard, C.ink);
  body += part(600, 'Downstream', 'Distribution and selling', 'after the business', C.cream, C.olive);
  figures.push({
    name: '01-chains-and-three-parts',
    svg: svg(900, 635, 'Global supply chains at a glance', body),
    alt: 'A simple chain runs supplier, manufacturer, consumer. A complex chain runs supplier, agent, wholesaler, retailer, consumer; each link adds cost but does a job. Below, three parts: upstream (suppliers and activities before the business), the enterprise (the business itself, turning inputs into products) and downstream (distribution and selling after the business).',
    caption: 'Simple and complex chains, and the three parts of supply chain management.',
    after: '## 3.2.1 Global supply chains',
  });
}
