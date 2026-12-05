// Cambridge O Level Mathematics 4024 time: leaves 22 40, flight 9 h 35 min, destination 5 h ahead (notes time-zone example).
import { assert, C, svg, panel, t, arrow, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-time';
export const notesAfter = '## Time zones';
export const needles = ['22 40', '9 h 35', '13 15'];

const m = (h, mi) => h * 60 + mi;
const dep = m(22, 40), flight = m(9, 35), ahead = 5 * 60;
const arr = dep + flight, local = arr + ahead;
const fmt = (v) => { const d = Math.floor(v / 1440), r = v % 1440; return { t: String(Math.floor(r / 60)).padStart(2, '0') + ' ' + String(r % 60).padStart(2, '0'), d }; };
assert.deepEqual(fmt(arr), { t: '08 15', d: 1 }); assert.deepEqual(fmt(local), { t: '13 15', d: 1 });
const o = [];
const X = (v) => 90 + (v - dep) * (700 / (local - dep));
const yb = 300;
o.push(arrow(60, yb, 840, yb, { w: 4 }));
const nodes = [[dep, '22 40', 'leaves', ''], [arr, '08 15', 'flight ends', '(next day, departure clock)'], [local, '13 15', 'local time', '(next day)']];
nodes.forEach(([v, tm, lab, sub], i) => {
  o.push(`<circle cx="${X(v).toFixed(1)}" cy="${yb}" r="11" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
  const anc = i === 0 ? 'start' : i === 2 ? 'end' : 'middle', dx = i === 0 ? -20 : i === 2 ? 20 : 0;
  o.push(t(X(v) + dx, yb - 62, tm, { size: 30, weight: 700, anchor: anc }));
  o.push(t(X(v) + dx, yb - 34, lab, { size: 18, anchor: anc, fill: C.muted, weight: 700 }));
  if (sub) o.push(t(X(v) + dx, yb + 52, sub, { size: 16, anchor: anc, fill: C.muted }));
});
const brace = (a, b, y, col, txt) => { o.push(`<path d="M${X(a).toFixed(1)},${y} L${X(a).toFixed(1)},${y + 12} L${X(b).toFixed(1)},${y + 12} L${X(b).toFixed(1)},${y}" fill="none" stroke="${col}" stroke-width="3.5"/>`); o.push(t((X(a) + X(b)) / 2, y + 42, txt, { size: 21, weight: 700, anchor: 'middle', fill: col })); };
brace(dep, arr, yb + 80, C.blue, 'flight: 9 h 35 min');
brace(arr, local, yb + 80, C.rust, '5 h ahead: + 5 h');
o.push(panel(60, 500, 780, 150));
o.push(t(90, 545, 'Destination ahead by h hours: local time = departure time + flight time + h', { size: 20, weight: 700 }));
o.push(t(90, 585, '22 40 + 9 h 35 min = 08 15 next day', { size: 20 }));
o.push(t(90, 622, '08 15 + 5 h = 13 15 local time, next day', { size: 20, weight: 700, fill: C.tealDark }));
export const figures = [fig('01-time-zone-timeline', '## Time zones',
  svg(W, 690, 'Arrival time across time zones', o.join('\n'), 'Leaves 22 40, flight 9 h 35 min, destination 5 h ahead'),
  'A timeline: the flight leaves at 22 40, and after a flight of 9 h 35 min the clock at the departure point reads 08 15 next day. Adding the 5 hour time difference gives a local arrival time of 13 15 next day.',
  'Leaving at 22 40 on a flight of 9 h 35 min to a place 5 h ahead: 22 40 + 9 h 35 min = 08 15 next day, and + 5 h gives 13 15 local time, next day.')];
