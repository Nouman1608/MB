// Figure for Cambridge O Level Economics 2281, Price changes (2.6): the four single shifts.
// Qualitative only: no numbers, so it matches both the study guide and the revision notes.
import { C, svg, t, note, line, dot, dash, panel, arrow, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-price-changes';

const M = 90 / 220; // slope magnitude of the drawn curves

// One mini diagram. which: 'D' or 'S'; dir: +1 shifts right, -1 shifts left.
function mini(px, py, which, dir, title, outcome) {
  const ox = px + 50, oy = py + 190, d = 40 * dir;
  const o = [panel(px, py, 410, 266)];
  o.push(t(px + 205, py + 30, title, { size: 19, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="${ox}" y1="${oy}" x2="${ox + 330}" y2="${oy}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 135}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`);
  o.push(t(ox - 8, oy - 142, 'P', { size: 15, weight: 700, anchor: 'end' }), t(ox + 330, oy + 20, 'Q', { size: 15, weight: 700, anchor: 'end' }));
  // lines as [x1,y1,x2,y2] in absolute coordinates
  const D1 = [ox + 60, oy - 120, ox + 280, oy - 30], S1 = [ox + 60, oy - 30, ox + 280, oy - 120];
  const sh = (l, k) => [l[0] + k, l[1], l[2] + k, l[3]];
  const D2 = which === 'D' ? sh(D1, d) : D1, S2 = which === 'S' ? sh(S1, d) : S1;
  const at = (l, x) => l[1] + ((l[3] - l[1]) / (l[2] - l[0])) * (x - l[0]);
  const meet = (a, b) => { // x where the two lines are equal
    const ma = (a[3] - a[1]) / (a[2] - a[0]), mb = (b[3] - b[1]) / (b[2] - b[0]);
    const x = (b[1] - a[1] + ma * a[0] - mb * b[0]) / (ma - mb); return [x, at(a, x)];
  };
  const [x1, y1] = meet(D1, S1), [x2, y2] = meet(D2, S2);
  o.push(line(...D1, C.muted, 4), line(...S1, C.muted, 4));
  const newCol = which === 'D' ? C.rust : C.tealDark;
  if (which === 'D') o.push(line(...D2, newCol, 5)); else o.push(line(...S2, newCol, 5));
  const lab = (l, name, col) => t(l[2] + 6, l[3] + (name[0] === 'S' ? -2 : 16), name, { size: 15, weight: 700, fill: col });
  o.push(lab(D1, 'D1', C.muted), lab(S1, 'S1', C.muted));
  if (which === 'D') o.push(lab(D2, 'D2', newCol)); else o.push(lab(S2, 'S2', newCol));
  o.push(dash(ox, y1, x1, y1, C.muted, 1.8), dash(x1, y1, x1, oy, C.muted, 1.8));
  o.push(dash(ox, y2, x2, y2, newCol, 2.2), dash(x2, y2, x2, oy, newCol, 2.2));
  o.push(dot(x1, y1, '#ffffff', 7), dot(x2, y2, C.mustard, 8));
  const up = y2 < y1;
  o.push(t(ox - 8, y1 + 5, 'P1', { size: 13, weight: 700, anchor: 'end' }), t(ox - 8, y2 + 5 + (Math.abs(y2 - y1) < 12 ? (up ? -9 : 9) : 0), 'P2', { size: 13, weight: 700, anchor: 'end', fill: newCol }));
  o.push(t(x1, oy + 16, 'Q1', { size: 13, weight: 700, anchor: 'middle' }), t(x2, oy + 16 + (Math.abs(x2 - x1) < 22 ? 13 : 0), 'Q2', { size: 13, weight: 700, anchor: 'middle', fill: newCol }));
  o.push(t(px + 205, py + 254, outcome, { size: 16, weight: 700, anchor: 'middle', fill: newCol }));
  return o.join('');
}

function four() {
  const o = [];
  o.push(mini(30, 90, 'D', +1, 'Demand increases (shifts right)', 'Shortage at old price: price up, sales up'));
  o.push(mini(460, 90, 'D', -1, 'Demand decreases (shifts left)', 'Surplus at old price: price down, sales down'));
  o.push(mini(30, 376, 'S', +1, 'Supply increases (shifts right)', 'Surplus at old price: price down, sales up'));
  o.push(mini(460, 376, 'S', -1, 'Supply decreases (shifts left)', 'Shortage at old price: price up, sales down'));
  const n = note(50, 662, 800, [
    'Two shifts at once: moving the same way, sales are certain and price is not.',
    ['When they move in opposite directions, price is certain and sales are not.', { fill: C.tealDark }],
    ['Equal shifts in the same direction leave the price unchanged.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 662 + n.height + 36, 'Price changes: the four single shifts', o.join('\n'));
}

export const figures = [
  { name: '01-four-single-shifts', after: '## 2.6.2 Consequences: solving a shift', svg: four(),
    alt: 'Four small demand and supply diagrams. An increase in demand creates a shortage at the old price, so price and sales both rise. A decrease in demand creates a surplus, so price and sales both fall. An increase in supply creates a surplus, so price falls and sales rise. A decrease in supply creates a shortage, so price rises and sales fall.',
    caption: 'Each single shift gives a clear effect on price and on sales.' },
];
