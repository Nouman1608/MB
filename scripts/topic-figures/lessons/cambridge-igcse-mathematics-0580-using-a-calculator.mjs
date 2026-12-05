// Cambridge IGCSE Mathematics 0580 using a calculator: the notes' decimal hours 2.85 h and 4.583333 h read as hours and minutes.
import { C, S, fig, t, box, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-using-a-calculator';
export const needles = ['2.85', '4.583333'];
near(0.85 * 60, 51, 1e-9); near(0.583333 * 60, 35, 1e-3);
const o = [];
const row = (y, disp, frac, mins, res) => {
  o.push(box(150, y, 220, 70, [disp], { fill: C.cream, edge: C.olive, size: 24 }));
  o.push(`<line x1="266" y1="${y}" x2="324" y2="${y}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
  o.push(box(470, y, 290, 70, [frac + ' × 60 = ' + mins], { fill: '#ffffff', edge: C.tealDark, size: 22 }));
  o.push(`<line x1="620" y1="${y}" x2="676" y2="${y}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
  o.push(box(775, y, 190, 70, [res], { fill: C.tealLight, edge: C.rust, size: 24 }));
};
row(170, '2.85 h', '0.85', '51', '2 h 51 min');
row(280, '4.583333 h', '0.583333', '35', '4 h 35 min');
o.push(t(150, 105, 'display', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(t(470, 105, 'decimal part to minutes', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(t(775, 105, 'time', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(t(450, 360, 'Hours = whole-number part; minutes = decimal part × 60.', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
export const figures = [fig('01-decimal-hours', '## Interpreting the display (1.14.3)',
  S(400, 'Reading a time from the display', o.join('\n')),
  'Two rows. A display of 2.85 hours has decimal part 0.85, and 0.85 × 60 = 51 minutes, so it is 2 h 51 min. A display of 4.583333 hours has decimal part 0.583333, and 0.583333 × 60 = 35 minutes, so it is 4 h 35 min.',
  'Reading decimal hours: 2.85 h is 2 h 51 min and 4.583333 h is 4 h 35 min (hours = whole part, minutes = decimal part × 60).')];
