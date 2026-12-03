// Cambridge A Level Economics 9708, 2.5 Consumer and producer surplus: the two triangles.
import { C, svg, axes, line, dash, dot, cap, t, area, panel } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-consumer-and-producer-surplus';

function surplus() {
  const o = [];
  const x0 = 110, y0 = 470, w = 480, h = 360;
  o.push(axes(x0, y0, w, h, 'Quantity', 'Price'));
  // demand from (x0, y0-320) to (x0+400, y0-10); supply from (x0, y0-60) to (x0+400, y0-310)
  const dTop = y0 - 320, sBot = y0 - 60;
  const qE = 220; // equilibrium quantity (x offset)
  // demand: p = dTop + (y0-10-dTop)*q/400 ; supply: p = sBot - (sBot-(y0-310))*q/400
  const dY = (q) => dTop + ((y0 - 20 - dTop) * q) / 400;
  const sY = (q) => sBot - ((sBot - (y0 - 300)) * q) / 400;
  // find intersection
  let q = 0; while (dY(q) < sY(q)) q += 0.5; // demand above supply until crossing (screen y: smaller is higher)
  const qe = q, pe = dY(qe);
  o.push(area([[x0, dTop], [x0 + qe, pe], [x0, pe]], C.teal, 0.8, C.tealDark));
  o.push(area([[x0, pe], [x0 + qe, pe], [x0, sBot]], C.mustard, 0.5, C.olive));
  o.push(line(x0, dTop, x0 + 400, y0 - 20, C.blue, 4.5));
  o.push(line(x0, sBot, x0 + 400, y0 - 300, C.rust, 4.5));
  o.push(dash(x0, pe, x0 + qe, pe));
  o.push(dash(x0 + qe, pe, x0 + qe, y0));
  o.push(dot(x0 + qe, pe));
  o.push(cap(x0 + 408, y0 - 12, 'D', C.blue, 20));
  o.push(cap(x0 + 408, y0 - 300, 'S', C.rust, 20));
  o.push(t(x0 - 12, pe + 6, 'P', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(x0 + qe, y0 + 28, 'Q', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(cap(x0 + 8, pe - 34, 'Consumer', C.tealDark, 18));
  o.push(cap(x0 + 8, pe - 12, 'surplus', C.tealDark, 18));
  o.push(cap(x0 + 8, pe + 28, 'Producer', C.olive, 18));
  o.push(cap(x0 + 8, pe + 50, 'surplus', C.olive, 18));
  // right panel
  o.push(panel(640, 130, 230, 330, '#fff', C.panelEdge));
  o.push(cap(655, 162, 'Consumer surplus', C.tealDark, 17));
  o.push(t(655, 186, 'Below demand, above', { size: 15 }));
  o.push(t(655, 206, 'price, up to quantity', { size: 15 }));
  o.push(cap(655, 246, 'Producer surplus', C.olive, 17));
  o.push(t(655, 270, 'Above supply, below', { size: 15 }));
  o.push(t(655, 290, 'price, up to quantity', { size: 15 }));
  o.push(cap(655, 330, 'Straight lines:', C.ink, 17));
  o.push(t(655, 354, 'each area is a triangle,', { size: 15 }));
  o.push(t(655, 374, '1/2 x base (quantity)', { size: 15 }));
  o.push(t(655, 394, 'x height (price gap)', { size: 15 }));
  o.push(cap(655, 430, 'Total = CS + PS', C.ink, 17));
  return svg(900, 560, 'Consumer and producer surplus', o.join('\n'));
}

export const figures = [
  { name: '01-surplus-areas', after: '## Building surplus from individuals', svg: surplus(),
    alt: 'Supply and demand diagram. Consumer surplus is the triangle below the demand curve and above the equilibrium price line, up to the quantity traded. Producer surplus is the triangle above the supply curve and below the price line. Each triangle is one half times base times height; total surplus is their sum.',
    caption: 'Consumer surplus lies between demand and price; producer surplus lies between price and supply.' },
];
