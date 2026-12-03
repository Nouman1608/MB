// OCR AS Economics H060, Allocation of resources: price held below equilibrium (concert venue example, same numbers in lesson and notes).
import { C, svg, t, axes, dash, line, dot, arrow, mkPlot, lab, stack, rect } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-allocation-of-resources';

function diagram() {
  // Q (seats) 0..9,500, P 0..95. Demand Qd = 9,000 - 100P, supply fixed at 4,000 seats.
  const p = { x0: 110, y0: 480, w: 380, h: 340 };
  const X = (q) => p.x0 + (q / 9500) * p.w, Y = (v) => p.y0 - (v / 95) * p.h;
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Tickets', 'Price (pounds)')];
  o.push(line(X(0), Y(90), X(9000), Y(0), C.blue, 4));
  o.push(line(X(4000), Y(0), X(4000), Y(92), C.tealDark, 4));
  o.push(lab(X(500) + 18, Y(85) - 14, 'Demand', C.blue, 19));
  o.push(lab(X(4000) + 8, Y(92) + 8, 'Supply: 4,000 seats', C.tealDark, 17));
  // cap at 30
  o.push(line(X(0), Y(30), X(6000), Y(30), C.rust, 4));
  o.push(lab(X(300), Y(30) - 10, 'Cap at 30', C.rust, 18));
  o.push(dash(X(0), Y(50), X(4000), Y(50), C.muted, 2));
  o.push(dash(X(6000), Y(30), X(6000), Y(0), C.muted, 2));
  o.push(dot(X(4000), Y(50), C.mustard), dot(X(4000), Y(30), '#ffffff', 7), dot(X(6000), Y(30), '#ffffff', 7));
  o.push(lab(p.x0 - 10, Y(50) + 6, '50', C.ink, 17, 'end'), lab(p.x0 - 10, Y(30) + 6, '30', C.ink, 17, 'end'));
  o.push(lab(X(4000), p.y0 + 22, '4,000', C.ink, 17, 'middle'), lab(X(6000), p.y0 + 22, '6,000', C.ink, 17, 'middle'));
  // shortage bracket
  o.push(arrow(X(4000) + 6, Y(14), X(6000) - 6, Y(14), { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(lab(X(5000), Y(14) - 12, 'Shortage', C.rust, 15, 'middle'));
  o.push(lab(X(5000), Y(14) + 24, '2,000', C.rust, 15, 'middle'));
  o.push(lab(X(4000) - 16, Y(50) + 26, 'E', C.ink, 19, 'end'));
  const s = stack(530, 108, 350, [
    { title: 'Three functions of price', body: ['Signalling: price changes carry information about scarcity to buyers and sellers.', 'Rationing: a higher price limits quantity demanded to the quantity available.', 'Incentive: a higher price rewards producers for supplying more.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'Price held below equilibrium', body: ['Demand is Qd = 9,000 - 100P. At the market price of 50, demand matches the 4,000 seats.', 'Capped at 30: Qd = 6,000, so there is a shortage of 2,000.', 'If price does not ration, something else does: queues, ballots, favouritism, resale.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(580, s.bottom + 28)), 'A price cap below the market price', o.join('\n'));
}

export const figures = [{
  name: '01-price-cap-shortage',
  after: '## Worked example: a ticket price held below equilibrium',
  svg: diagram(),
  alt: 'Diagram of a concert venue with 4,000 seats shown as a vertical supply line and a downward-sloping demand curve. The market price is 50. A price cap at 30 lies below it, where 6,000 tickets are demanded, leaving a shortage of 2,000. Cards explain the signalling, rationing and incentive functions of price.',
  caption: 'With the price capped at 30, 6,000 tickets are demanded for 4,000 seats: a shortage of 2,000, so something other than price must ration the seats.',
}];
