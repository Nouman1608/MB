// Figure for OCR GCSE Economics J205, Limitations of markets (3.8). Externalities, the market outcome and the policies that correct each; no numbers.
import { C, svg, t, card, arrow, W } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-limitations-of-markets';

function fig() {
  const o = [];
  const top = 100;
  o.push(t(450, top, 'Markets ignore external costs and benefits to third parties', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const lanes = [
    { x: 20, head: 'Negative externality', ex: 'An external cost, such as pollution', out: 'Overproduction', ob: 'Too much is produced compared with the level best for society.', pol: ['Tax: raises cost and price', 'Legislation and regulation: ban or limit', 'Information provision'], f: '#f3d9c8', e: C.rust },
    { x: 460, head: 'Positive externality', ex: 'An external benefit, such as reduced spread of disease', out: 'Underproduction', ob: 'Too little is produced compared with the level best for society.', pol: ['Subsidy: lowers cost and price', 'State provision: supplied, often free', 'Information provision'], f: C.tealLight, e: C.tealDark },
  ];
  const w = 420;
  const y1 = top + 24;
  lanes.forEach((l) => {
    const a = card(l.x, y1, w, { title: l.head, body: [l.ex], fill: l.f, edge: l.e, tsize: 20, bsize: 16, h: 118 });
    const b = card(l.x, y1 + 118 + 34, w, { title: l.out, body: [l.ob], fill: '#ffffff', edge: l.e, tsize: 20, bsize: 16, h: 100 });
    const c = card(l.x, y1 + 118 + 34 + 100 + 34, w, { title: 'Policies that correct it', body: l.pol, fill: C.cream, edge: C.olive, tsize: 20, bsize: 16, h: 160 });
    o.push(a.svg, b.svg, c.svg);
    const cx = l.x + w / 2;
    o.push(arrow(cx, y1 + 118 + 4, cx, y1 + 118 + 30, { w: 4 }));
    o.push(arrow(cx, y1 + 118 + 34 + 100 + 4, cx, y1 + 118 + 34 + 100 + 30, { w: 4 }));
  });
  return svg(W, y1 + 118 + 34 + 100 + 34 + 160 + 24, 'Externalities and the policies that correct them', o.join('\n'));
}

export const figures = [{
  name: '01-externalities-and-policies',
  after: '## Choosing the right policy',
  svg: fig(),
  alt: 'Two columns. A negative externality leads to overproduction and is corrected by tax, legislation and regulation or information provision. A positive externality leads to underproduction and is corrected by subsidy, state provision or information provision.',
  caption: 'Negative externalities cause overproduction and positive externalities cause underproduction; each policy targets one of them.',
}];
