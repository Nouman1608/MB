// Figures for OCR A Level Business H431, Service marketing: Linden Day Spa perishable capacity.
import { C, svg, t, rect, fin, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-service-marketing';

function spa() {
  const slots = 36, used = slots * 0.75, price = 48;
  same(used, 27, 'used'); same(used * price, 1296, 'rev'); same((slots - used) * price, 432, 'lost');
  const disc = price * 0.75; same(disc, 36, 'disc'); same(6 * disc, 216, 'extra'); same(6 * (disc - 9), 162, 'contrib');
  const o = [];
  const sz = 44, gap = 6, x0 = 60, y0 = 120;
  for (let k = 0; k < 36; k++) {
    const r = Math.floor(k / 9), c = k % 9;
    let fill = C.tealDark, edge = C.tealDark;
    if (k >= 27) { if (k < 33) { fill = C.mustard; edge = C.ink; } else { fill = '#ffffff'; edge = C.muted; } }
    o.push(rect(x0 + c * (sz + gap), y0 + r * (sz + gap), sz, sz, fill, edge, 3, 8));
  }
  const kx = x0 + 9 * (sz + gap) + 20;
  const key = [
    [C.tealDark, C.tealDark, '27 slots used (75%)', '27 × £48 = £1,296 revenue'],
    [C.mustard, C.ink, '6 slots filled by the discount', '25% off peak = £36; 6 × £36 = £216'],
    ['#ffffff', C.muted, '3 slots still empty', ''],
  ];
  const kyy = [146, 232, 330];
  key.forEach(([f, e, a, b], i) => {
    o.push(rect(kx, kyy[i] - 18, 26, 26, f, e, 3, 6));
    o.push(t(kx + 38, kyy[i], a, { size: 16, weight: 700 }));
    if (b) o.push(t(kx + 38, kyy[i] + 22, b, { size: 15, fill: C.muted }));
  });
  o.push(t(kx + 38, kyy[1] + 44, 'Variable cost £9 each', { size: 15, fill: C.muted }));
  o.push(t(kx + 38, kyy[1] + 66, '6 × (£36 − £9) = £162 contribution', { size: 15, fill: C.muted }));
  o.push(t(x0, 372, '36 treatment slots a day at £48. The 9 empty slots are worth £432.', { size: 16, weight: 700 }));
  return fin('Linden Day Spa: perishable capacity', o, 410, [
    'An unused slot cannot be stored for tomorrow, so its revenue is lost.',
    'Regular customers may switch to off-peak times and pay less.',
  ]);
}

export const figures = [
  { name: '01-linden-slots', after: '### Worked example 1: the cost of perishability', svg: spa(),
    alt: 'Grid of the 36 daily treatment slots at Linden Day Spa. 27 slots are used at 48 pounds each, giving 1,296 pounds revenue. Of the 9 empty slots worth 432 pounds, a 25 percent off-peak discount to 36 pounds fills 6, adding 216 pounds revenue and 162 pounds contribution after a variable cost of 9 pounds each. 3 slots stay empty.',
    caption: 'Linden Day Spa: 36 slots a day, 27 used, and 6 of the 9 empty slots filled by an off-peak discount.' },
];
