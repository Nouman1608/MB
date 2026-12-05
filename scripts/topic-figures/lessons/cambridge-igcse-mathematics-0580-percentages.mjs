// Cambridge IGCSE Mathematics 0580 percentages: the notes' repeated change, +20% then -10% gives 1.2 x 0.9 = 1.08 (an 8% increase).
import { C, S, fig, t, box, conn, ck, near, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-percentages';
export const needles = ['1.2 × 0.9 = 1.08', '8% increase'];
near(1 + 20 / 100, 1.2, 1e-9); near(1 - 10 / 100, 0.9, 1e-9); near(1.2 * 0.9, 1.08, 1e-9); near((1.08 - 1) * 100, 8, 1e-9);
const o = [];
o.push(box(180, 230, 240, 120, ['+20%', 'multiplier 1.2'], { fill: C.tealLight, edge: C.tealDark, size: 24 }));
o.push(box(450, 230, 240, 120, ['−10%', 'multiplier 0.9'], { fill: C.cream, edge: C.olive, size: 24 }));
o.push(box(720, 230, 240, 120, ['overall', '1.2 × 0.9 = 1.08'], { fill: '#ffffff', edge: C.rust, size: 24 }));
o.push(`<line x1="302" y1="230" x2="328" y2="230" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
o.push(`<line x1="572" y1="230" x2="598" y2="230" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
o.push(t(450, 134, 'Repeated percentage change (Extended)', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(450, 340, 'Multiply the multipliers: an overall 8% increase', { size: 26, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(450, 390, 'The same percentage up then down always gives an overall decrease.', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(t(450, 424, 'For n equal changes, raise the multiplier to the power n.', { size: 18, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-repeated-change', '## Extended only',
  S(470, 'Multiplying the multipliers', o.join('\n')),
  'A flow of three boxes: a 20 percent increase with multiplier 1.2, then a 10 percent decrease with multiplier 0.9, giving an overall multiplier of 1.2 × 0.9 = 1.08, which is an overall 8 percent increase.',
  'A 20% increase then a 10% decrease: 1.2 × 0.9 = 1.08, an overall 8% increase.')];
