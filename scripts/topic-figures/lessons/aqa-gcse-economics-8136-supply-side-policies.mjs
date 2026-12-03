// Figure for AQA GCSE Economics 8136, Supply-side policies (3.2.2.4). The lesson's idea (shift the limit outwards) and four improvements; no numbers.
import { C, svg, t } from '../style.mjs';
import { axes } from '../shapes.mjs';
import { card, label, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-supply-side-policies';

function ppc() {
  const o = [];
  const x0 = 70, y0 = 440, w = 380, h = 330;
  o.push(axes(x0, y0, w, h, 'Output of good X', 'Output of good Y'));
  const arc = (rx, ry, col, dashed) => `<path d="M ${x0} ${y0 - ry} A ${rx} ${ry} 0 0 1 ${x0 + rx} ${y0}" fill="none" stroke="${col}" stroke-width="4"${dashed ? ' stroke-dasharray="9 7"' : ''}/>`;
  o.push(arc(190, 180, C.ink, true));
  o.push(arc(300, 285, C.tealDark, false));
  const ang = Math.PI / 6;
  o.push(arrow(x0 + 190 * Math.cos(ang) + 6, y0 - 180 * Math.sin(ang) - 4, x0 + 300 * Math.cos(ang) - 8, y0 - 285 * Math.sin(ang) + 6, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(x0 + 14, y0 - 100, 'limit before', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(x0 + 190, y0 - 262, 'limit after', { size: 15, weight: 700, fill: C.tealDark }));
  const px = 490, pw = 390;
  const levers = [
    ['Quantity of labour', 'Lower direct taxes: workers keep more of each extra pound, so a stronger incentive to work.', C.tealLight, C.tealDark],
    ['Quality of labour', 'Education and training: skills and productivity rise.', C.cream, C.olive],
    ['Capital', 'Lower taxes on business profits: more to reinvest in machinery, research and training.', '#dfe9f6', C.blue],
    ['Efficiency of markets', 'Trade union reform, privatisation and deregulation: more competition and flexibility.', '#f3d9c8', C.rust],
  ];
  let y = 100;
  levers.forEach(([ti, b, fill, edge]) => {
    const c = card(px, y, pw, { title: ti, body: [b], fill, edge, tsize: 18, bsize: 15 });
    o.push(c.svg);
    y += c.h + 12;
  });
  const by = Math.max(y, y0 + 70) + 6;
  o.push(card(20, by, 860, { title: 'Moving the limit, not just using it', body: ['Fiscal and monetary policy change how much capacity is used. Supply-side policies move the limit outwards, so real GDP can rise without excess demand pushing up prices.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 16 }).svg);
  return svg(W, by + 110 + 30, 'Supply-side policies shift the limit outwards', o.join('\n'));
}

export const figures = [{
  name: '01-limit-shifts-out',
  after: '## The idea: shifting the economy\'s limits outwards',
  svg: ppc(),
  alt: 'Production possibility curve moving outwards, with four supply-side improvements: quantity of labour, quality of labour, capital and efficiency of markets, each with an example policy.',
  caption: 'Supply-side policies improve labour, capital and markets, moving the economy\'s production limit outwards.',
}];
