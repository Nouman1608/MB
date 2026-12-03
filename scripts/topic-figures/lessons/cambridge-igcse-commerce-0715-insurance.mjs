// Figure for Cambridge IGCSE Commerce 0715, Insurance (5.3.3): pooling of risk and what a premium covers.
import { C, svg, t, rect, note } from './_cambridge-igcse-commerce-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'cambridge-igcse-commerce-0715-insurance';
function pooling() {
  const o = [];
  const box = (x, y, w, h, head, sub, fill, edge) => {
    o.push(rect(x, y, w, h, fill, edge, 3.5, 16), t(x + w / 2, y + 44, head, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    sub.forEach((s, i) => o.push(t(x + w / 2, y + 76 + i * 24, s, { size: 17, anchor: 'middle' })));
  };
  box(40, 120, 230, 130, 'Many people or firms', ['all pay premiums'], C.tealLight, C.tealDark);
  box(335, 120, 230, 130, 'One fund', ['the premiums are', 'paid into it'], C.cream, C.olive);
  box(630, 120, 230, 130, 'A few members', ['suffer a loss', 'in any year'], '#f3d9c8', C.rust);
  o.push(arrow(274, 185, 331, 185, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(569, 185, 626, 185, { color: C.olive, marker: 'ahO' }));
  o.push(t(450, 282, 'The fund pays the claims, so the cost is shared.', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(rect(130, 308, 640, 120, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(450, 342, 'A premium must cover', { size: 19, weight: 700, anchor: 'middle' }));
  ['claims', 'running costs', 'profit'].forEach((s, i) => {
    o.push(rect(160 + i * 200, 360, 180, 40, C.tealLight, C.tealDark, 2.5, 20), t(250 + i * 200, 387, s, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  });
  const n = note(50, 456, 800, ['Premium = value insured x rate.', ['Alarms, sprinklers, good security and no claims lower the premium; past claims raise it.', { fill: C.tealDark }]]);
  o.push(n.svg);
  return svg(900, 456 + n.height + 40, 'Pooling of risk and the premium', o.join('\n'));
}
export const figures = [
  { name: '01-pooling-of-risk', after: '## How do enterprises make use of insurance? (5.3.3)', svg: pooling(),
    alt: 'Diagram of pooling. Many people or firms pay premiums into one fund. Only a few members suffer a loss in any year, and the fund pays their claims so the cost is shared. A premium must cover claims, running costs and profit. Premium equals value insured times rate.',
    caption: 'Many pay into one fund; the fund pays the few who claim.' },
];
