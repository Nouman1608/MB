// Cambridge IGCSE Mathematics 0580 interpreting statistical data: the notes' bars 95 and 100 on an axis starting at 90.
import { C, S, fig, t, rect, line, ck, near, halo, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-interpreting-statistical-data';
export const needles = ['95 and 100', '5.26%'];
const a = 95, b = 100, base = 90;
ck(a - base, 5); ck(b - base, 10); ck((b - base) / (a - base), 2);
near((b - a) / a * 100, 5.263157, 1e-3); ck(Math.round(((b - a) / a * 100) * 100) / 100, 5.26);
const o = [];
const panelBars = (x0, y0, w, h, lo, hi, step, title, tag) => {
  let s = t(x0 + w / 2, y0 - h - 34, title, { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  for (let v = lo; v <= hi + 1e-9; v += step) { const y = y0 - ((v - lo) / (hi - lo)) * h; s += `<line x1="${x0}" y1="${y}" x2="${x0 + w}" y2="${y}" stroke="#d9e2e1" stroke-width="1.5"/>` + t(x0 - 10, y + 5, String(v), { size: 16, anchor: 'end' }); }
  [[a, 'A'], [b, 'B']].forEach(([v, lab], i) => {
    const bh = ((v - lo) / (hi - lo)) * h, bx = x0 + 30 + i * (w / 2 - 10), bw = w / 2 - 50;
    s += rect(bx, y0 - bh, bw, bh, i ? C.cream : C.tealLight, C.ink, 3) + t(bx + bw / 2, y0 - bh - 10, String(v), { size: 20, weight: 700, anchor: 'middle' }) + t(bx + bw / 2, y0 + 26, lab, { size: 18, anchor: 'middle' });
  });
  s += line(x0, y0, x0 + w, y0, C.ink, 3) + line(x0, y0, x0, y0 - h, C.ink, 3);
  return s;
};
o.push(panelBars(90, 430, 330, 260, 90, 100, 5, 'Axis starts at 90', ''));
o.push(panelBars(530, 430, 330, 260, 0, 100, 25, 'Axis starts at 0', ''));
o.push(t(255, 480, 'Bars 5 and 10 units tall:', { size: 17, anchor: 'middle', fill: C.rust, weight: 700 }), t(255, 504, 'one looks twice the other.', { size: 17, anchor: 'middle', fill: C.rust, weight: 700 }));
o.push(t(695, 480, 'Same data, honest scale.', { size: 17, anchor: 'middle', fill: C.tealDark, weight: 700 }));
o.push(t(450, 548, 'Real increase = 5 ÷ 95 × 100 = 5.26% (3 s.f.)', { size: 22, weight: 700, anchor: 'middle' }));
export const figures = [fig('01-misleading-axis', '## Misleading diagrams',
  S(590, 'A vertical axis that does not start at 0', o.join('\n')),
  'Two bar charts of the same two values, 95 and 100. On the left the axis starts at 90, so the bars are 5 and 10 units tall and one looks twice the other. On the right the axis starts at 0 and the bars look similar. The real increase is 5 ÷ 95 × 100 = 5.26% to 3 significant figures.',
  'Bars of 95 and 100 on an axis starting at 90 look like 5 and 10 units, so one looks twice the other; the real increase is 5 ÷ 95 × 100 = 5.26% (3 s.f.).')];
