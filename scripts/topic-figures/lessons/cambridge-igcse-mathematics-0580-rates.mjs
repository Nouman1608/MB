// Cambridge IGCSE Mathematics 0580 rates: the notes' speed conversions, km/h to m/s (divide by 3.6) and m/s to km/h (multiply by 3.6).
import { C, S, fig, t, box, conn, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-rates';
export const needles = ['3.6', '54 km/h', '25 m/s'];
near(54 / 3.6, 15, 1e-9); near(25 * 3.6, 90, 1e-9);
const o = [];
o.push(box(150, 250, 200, 110, ['km/h'], { fill: C.tealLight, edge: C.tealDark, size: 30 }));
o.push(box(750, 250, 200, 110, ['m/s'], { fill: C.cream, edge: C.olive, size: 30 }));
o.push(conn([262, 218], [638, 218], { col: C.tealDark, w: 4, marker: 'ahT' }));
o.push(conn([638, 282], [262, 282], { col: C.rust, w: 4, marker: 'ahR' }));
o.push(t(450, 196, '÷ 3.6', { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(450, 322, '× 3.6', { size: 26, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(450, 164, 'e.g. 54 km/h = 15 m/s', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(450, 358, 'e.g. 25 m/s = 90 km/h', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
export const figures = [fig('01-speed-units', '### Converting speed units',
  S(400, 'Converting between km/h and m/s', o.join('\n')),
  'Two boxes, km/h on the left and m/s on the right. An arrow from km/h to m/s is labelled divide by 3.6, for example 54 km/h = 15 m/s. An arrow back from m/s to km/h is labelled multiply by 3.6, for example 25 m/s = 90 km/h.',
  'km/h to m/s: divide by 3.6 (54 km/h = 15 m/s). m/s to km/h: multiply by 3.6 (25 m/s = 90 km/h).')];
