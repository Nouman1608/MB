import { C, svg, path } from '../style.mjs';
import { tx, rect, pill, harrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-employer-employee-relations-9725';
export const figures = [];

{
  let b = '';
  const w = 240, h = 110, xs = [30, 330, 630];
  const box = (x, y, head, subs, fill) => {
    let s = rect(x, y, w, h, { fill, edge: C.ink, rx: 14 });
    s += tx(x + w / 2, y + (subs.length ? 36 : 62), head, { size: 20, weight: 700, anchor: 'middle' });
    subs.forEach((l, i) => (s += tx(x + w / 2, y + 62 + i * 22, l, { size: 16, anchor: 'middle' })));
    return s;
  };
  b += box(xs[0], 120, 'No consultation', [], C.tealLight);
  b += box(xs[1], 120, 'Resentment', [], C.tealLight);
  b += box(xs[2], 120, 'Industrial action', ['work to rule,', 'overtime ban, strike'], C.cream);
  b += harrow(xs[0] + w + 4, xs[1] - 6, 175);
  b += harrow(xs[1] + w + 4, xs[2] - 6, 175);
  // elbow from box 3 down and back to box 4
  b += path(`M ${xs[2] + w / 2} ${120 + h + 4} L ${xs[2] + w / 2} 262 L ${xs[0] + w / 2} 262 L ${xs[0] + w / 2} 296`, { stroke: C.ink, w: 3.5, extra: 'marker-end="url(#ah)"' });
  b += box(xs[0], 300, 'Lost output', ['and late orders'], '#f3d9c8');
  b += box(xs[1], 300, 'Lost customers', ['and revenue'], '#f3d9c8');
  b += box(xs[2], 300, 'Pressure to settle', [], '#f3d9c8');
  b += harrow(xs[0] + w + 4, xs[1] - 6, 355);
  b += harrow(xs[1] + w + 4, xs[2] - 6, 355);
  b += rect(30, 450, 840, 70, { fill: C.mustard, edge: C.ink });
  b += tx(450, 483, 'Break the chain early: consulting before the change', { size: 20, weight: 700, anchor: 'middle' });
  b += tx(450, 507, 'is usually the cheapest option.', { size: 20, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-dispute-chain',
    svg: svg(900, 550, 'How a dispute builds', b),
    alt: 'A six-step chain read left to right on the top row then left to right on the bottom row. No consultation leads to resentment, then industrial action (work to rule, overtime ban, strike). That leads to lost output and late orders, then lost customers and revenue, then pressure to settle. A banner says breaking the chain early by consulting before the change is usually cheapest.',
    caption: 'The chain examiners reward: no consultation leads to resentment, industrial action, lost output, lost customers and pressure to settle.',
    after: '## How a dispute builds',
  });
}
