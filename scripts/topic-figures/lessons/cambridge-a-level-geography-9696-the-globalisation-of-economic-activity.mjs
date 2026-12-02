// Figure for Cambridge A Level Geography 9696, 13.1 The globalisation of economic activity: the relocation matrix.
import { C, svg, tx, rect, card } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-the-globalisation-of-economic-activity';
const W = 900;

function matrix() {
  const o = [];
  const x0 = 250, cw = 300, ch = 120, y0 = 190;
  o.push(tx(x0 + cw / 2 + 10, 160, 'Same firm', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(tx(x0 + cw * 1.5 + 30, 160, 'Another firm', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(tx(230, y0 + ch / 2 + 6, 'Same country', { size: 20, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(tx(230, y0 + ch * 1.5 + 26, 'Another country', { size: 20, weight: 700, anchor: 'end', fill: C.tealDark }));
  const cells = [
    ['In-house', 0, 0, '#dfe9f6', C.blue],
    ['Domestic outsourcing', 1, 0, C.tealLight, C.tealDark],
    ['Captive offshoring', 0, 1, C.cream, C.olive],
    ['Offshore outsourcing', 1, 1, '#f3d9c8', C.rust],
  ];
  cells.forEach(([s, c, r, f, e]) => {
    const x = x0 + c * (cw + 20), y = y0 + r * (ch + 20);
    o.push(rect(x, y, cw, ch, f, e, 2.5, 12));
    o.push(tx(x + cw / 2, y + ch / 2 + 7, s, { size: 21, weight: 700, anchor: 'middle', fill: e }));
  });
  o.push(tx(450, 490, 'Offshoring means the work moves to another country.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(W, 520, 'Where is the work done, and by whom?', o.join('\n'));
}

export const figures = [
  { name: '01-relocation-matrix', after: '## Changes in the location of economic activity', svg: matrix(),
    alt: 'Two by two grid. Same country and same firm: in-house. Same country and another firm: domestic outsourcing. Another country and same firm: captive offshoring. Another country and another firm: offshore outsourcing.',
    caption: 'Relocation matrix: in-house, domestic outsourcing, captive offshoring and offshore outsourcing.' },
];
