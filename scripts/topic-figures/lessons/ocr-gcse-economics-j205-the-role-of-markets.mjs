// Figure for OCR GCSE Economics J205, The role of markets (2.1). The three sectors along a chain of production; no numbers.
import { C, svg, t, card, arrow, W } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-the-role-of-markets';

function fig() {
  const o = [];
  const items = [
    { h: 'Primary', d: 'Extracting or growing natural resources', ex: 'Farming, fishing, forestry, mining', f: C.tealLight, e: C.tealDark },
    { h: 'Secondary', d: 'Manufacturing and construction: turning materials into goods', ex: 'Car making, house building', f: C.cream, e: C.olive },
    { h: 'Tertiary', d: 'Providing services', ex: 'Banks, transport, teaching, health care', f: '#f3d9c8', e: C.rust },
  ];
  const w = 270, gap = 25, y = 110, h = 180;
  items.forEach((it, i) => {
    const x = 20 + i * (w + gap + 0);
    o.push(card(x, y, w, { title: it.h + ' sector', body: [it.d, it.ex], fill: it.f, edge: it.e, tsize: 21, bsize: 16, h }).svg);
    if (i < 2) o.push(arrow(x + w + 2, y + h / 2, x + w + gap - 2, y + h / 2, { w: 4 }));
  });
  const n = card(20, y + h + 24, 860, { title: 'Classify the activity, not the whole firm', body: ['A farm shop is tertiary even though the farm is primary. Retail is a service.', 'The sectors depend on each other along a chain of production.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 16 });
  o.push(n.svg);
  return svg(W, y + h + 24 + n.h + 24, 'The three sectors along a chain of production', o.join('\n'));
}

export const figures = [{
  name: '01-three-sectors',
  after: '## The three sectors along a chain of production',
  svg: fig(),
  alt: 'Three boxes joined by arrows: the primary sector extracts or grows natural resources, the secondary sector manufactures and constructs, and the tertiary sector provides services. A note says to classify the activity, not the whole firm.',
  caption: 'Primary, secondary and tertiary activities are linked in a chain of production.',
}];
