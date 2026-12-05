// Cambridge O Level Mathematics 4024 rates: average speed, 120 km at 60 km/h then 90 km at 45 km/h, average 52.5 km/h (notes example).
import { assert, C, svg, panel, t, cart, markPoint, line, polyline, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-rates';
export const notesAfter = '### Average speed';
export const needles = ['120 km at 60 km/h', '52.5'];

const legs = [[120, 60], [90, 45]];
const times = legs.map(([dst, sp]) => dst / sp); assert.deepEqual(times, [2, 2]);
const totalD = 210, totalT = 4; assert.equal(legs[0][0] + legs[1][0], totalD); assert.equal(times[0] + times[1], totalT);
assert.equal(totalD / totalT, 52.5); assert.equal((60 + 45) / 2, 52.5);
const g = cart({ ox: 120, oy: 500, sx: 100, sy: 1.6, xmin: 0, xmax: 4.4, ymin: 0, ymax: 220, xstep: 1, ystep: 30, size: 15, edge: true, xl: 'Time (hours)', yl: 'Distance (km)' });
const o = [g.svg];
o.push(line(g.X(0), g.Y(0), g.X(4), g.Y(210), C.muted, 3.5));
o.push(polyline([[g.X(0), g.Y(0)], [g.X(2), g.Y(120)], [g.X(4), g.Y(210)]], C.blue, 5));
o.push(markPoint(g, 2, 120, '(2, 120)', { dx: -16, dy: -12, anchor: 'end' }));
o.push(markPoint(g, 4, 210, '(4, 210)', { dx: -16, dy: -14, anchor: 'end' }));
o.push(t(g.X(1), g.Y(60) - 22, '60 km/h', { size: 19, weight: 700, fill: C.blue, anchor: 'end' }));
o.push(t(g.X(3) + 12, g.Y(165) + 34, '45 km/h', { size: 19, weight: 700, fill: C.blue }));
o.push(t(g.X(2.45), g.Y(172), 'grey line: average', { size: 17, weight: 700, fill: C.muted, anchor: 'end' }));
o.push(t(g.X(2.45), g.Y(172) + 22, '52.5 km/h', { size: 17, weight: 700, fill: C.muted, anchor: 'end' }));
o.push(panel(600, 170, 270, 340));
const rows = [['Average speed', 700, 20, C.ink], ['= total distance ÷ total time', 400, 16, C.ink], ['120 km at 60 km/h → 2 h', 400, 17, C.blue], ['90 km at 45 km/h → 2 h', 400, 17, C.blue], ['(120 + 90) ÷ (2 + 2)', 400, 18, C.ink], ['= 210 ÷ 4', 400, 18, C.ink], ['= 52.5 km/h', 700, 24, C.tealDark]];
const ys = [215, 252, 300, 335, 385, 420, 470];
rows.forEach(([s, w2, sz, fl], i) => o.push(t(618, ys[i], s, { size: sz, weight: w2, fill: fl })));
export const figures = [fig('01-average-speed', '### Average speed over a whole journey',
  svg(W, 650, 'Average speed over a journey', o.join('\n'), '120 km at 60 km/h, then 90 km at 45 km/h'),
  'A distance-time graph. The first part rises 120 km in 2 hours at 60 km/h. The second part rises 90 km more in 2 hours at 45 km/h, ending at 210 km after 4 hours. A grey line from the origin to the end point shows the average speed of 210 divided by 4, which is 52.5 km/h.',
  'Average speed = total distance ÷ total time: 120 km at 60 km/h takes 2 h and 90 km at 45 km/h takes 2 h, so the average is 210 ÷ 4 = 52.5 km/h.')];
