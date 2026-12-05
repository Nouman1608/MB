// Cambridge IGCSE Mathematics 0580 units of measure: the notes' cuboid container 1.5 m by 40 cm by 30 cm holds 180 litres.
import { C, S, fig, t, poly, steps, ck, near, halo } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-units-of-measure';
export const needles = ['1.5 m', '40 cm', '30 cm', '180 000', '180 litres'];
const L = 1.5 * 100, B = 40, H = 30; // cm
ck(L, 150);
ck(L * B * H, 180000);
ck(L * B * H / 1000, 180);
const k = 1.8, w = L * k, h = H * k, dx = 46, dy = -34;
const x0 = 130, y0 = 190;
const o = [];
o.push(poly([[x0, y0], [x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + dx, y0 + dy]], C.tealLight, C.ink, 3));
o.push(poly([[x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + w + dx, y0 + h + dy], [x0 + w, y0 + h]], C.cream, C.ink, 3));
o.push(poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], '#ffffff', C.ink, 3));
o.push(t(x0 + w / 2, y0 + h + 34, '1.5 m = 150 cm', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(x0 - 12, y0 + h / 2 + 7, '30 cm', { size: 20, weight: 700, anchor: 'end', fill: C.olive }));
o.push(t(x0 + w + dx + 12, y0 + dy / 2 + 12, '40 cm', { size: 20, weight: 700, anchor: 'start', fill: C.rust }));
o.push(t(x0 + w / 2, y0 + h / 2 + 7, 'cuboid container', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(steps(580, 100, 300, 'Litres held', [
  ['work in cm:', {}],
  ['150 × 40 × 30 = 180 000 cm³', { size: 18 }],
  ['÷ 1000:', {}],
  ['180 litres', { weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-cuboid-litres', '## Practical situations',
  S(300, 'How many litres does the cuboid hold?', o.join('\n')),
  'A cuboid container drawn in perspective, 1.5 m (150 cm) long, 40 cm deep and 30 cm high. A panel works in centimetres: 150 × 40 × 30 = 180 000 cm³, then divides by 1000 to give 180 litres.',
  'A cuboid 1.5 m by 40 cm by 30 cm: work in cm, 150 × 40 × 30 = 180 000 cm³, and ÷ 1000 gives 180 litres.')];
