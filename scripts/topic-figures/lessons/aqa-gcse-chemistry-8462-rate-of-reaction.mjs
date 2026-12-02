// Figure for AQA GCSE Chemistry 8462, Rate of reaction: reading a rate graph.
import { C, t, tc, line, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-rate-of-reaction';
function fig() {
  const o = []; const x0 = 100, y0 = 470;
  o.push(arrow(x0, y0, x0, 120, { w: 3 })); o.push(arrow(x0, y0, 600, y0, { w: 3 }));
  o.push(t(x0 + 14, 126, 'Quantity of product formed', { size: 17, weight: 700 })); o.push(tc(350, y0 + 40, 'Time', { size: 17, weight: 700 }));
  o.push(`<path d="M${x0},${y0} C${x0 + 50},${y0 - 200} ${x0 + 160},${y0 - 300} ${x0 + 290},${y0 - 320} L${x0 + 480},${y0 - 320}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>`);
  o.push(arrow(x0 + 100, y0 - 110, x0 + 30, y0 - 110, { color: C.rust, marker: 'ahR', w: 3.5 })); o.push(t(x0 + 112, y0 - 116, 'Steepest at the start:', { size: 16, weight: 700, fill: C.rust })); o.push(t(x0 + 112, y0 - 94, 'fastest rate', { size: 16, weight: 700, fill: C.rust }));
  o.push(tc(x0 + 400, y0 - 366, 'Flat when a reactant', { size: 16, weight: 700, fill: C.blue })); o.push(tc(x0 + 400, y0 - 346, 'has run out', { size: 16, weight: 700, fill: C.blue }));
  card(o, 640, 110, 210, 410, 'Reading the graph', C.cream, C.olive);
  lines(o, 656, 172, ['A steeper line means a faster reaction.', 'The rate falls as reactants are used up.', 'Mean rate = quantity of reactant used ÷ time, or quantity of product formed ÷ time.', 'Units: g/s or cm³/s.'], 180, { size: 15, lh: 1.35 });
  return finish(o, 540, 'Rate of reaction from a graph', ['Rate is fastest at the start. Higher tier only: the rate at a point is the gradient of a tangent to the curve.']);
}
export const figures = [{
  name: '01-rate-graph', after: '### Graphs of rate', svg: fig(),
  alt: 'Graph of quantity of product formed against time. The curve rises steeply at the start, where the rate is fastest, becomes less steep as reactants are used up, and goes flat when a reactant has run out. A side panel says a steeper line means a faster reaction, the rate falls as reactants are used up, mean rate is quantity of reactant used or product formed divided by time, in g/s or cm3/s.',
  caption: 'A rate graph: steepest at the start, flat when a reactant has run out.' }];
