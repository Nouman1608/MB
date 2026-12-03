// Figure for Cambridge A Level Mathematics 9709, 5.1 Representation of data: class boundaries (the notes' table).
import { svg, panel, t, C } from '../style.mjs';
import { rect, line } from '../shapes.mjs';
import { W, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-representation-of-data';

function boundaries() {
  // [recorded as, class written, lower boundary, upper boundary, width, lowest written value, highest written value]
  const rows = [
    ['nearest whole unit', '10–14', 9.5, 14.5, 5, 10, 14],
    ['nearest 0.1', '2.0–2.4', 1.95, 2.45, 0.5, 2.0, 2.4],
    ['age in completed years', '20–29', 20, 30, 10, 20, 29],
    ['inequality form', '10 ≤ t &lt; 15', 10, 15, 5, 10, 15],
  ];
  rows.forEach(([, , lo, hi, w]) => near(hi - lo, w, 1e-9));
  const o = [];
  const x0 = 350, x1 = 790;       // pixel range of every bar
  const y0 = 130, rh = 120;
  rows.forEach(([rec, cls, lo, hi, w, wlo, whi], i) => {
    const y = y0 + i * rh;
    o.push(rect(40, y - 14, 820, rh - 14, '#ffffff', C.panelEdge, 2, 12));
    o.push(t(60, y + 20, rec, { size: 17, weight: 700 }));
    o.push(t(60, y + 46, `written ${cls}`, { size: 17, fill: C.tealDark, weight: 700 }));
    o.push(rect(x0, y + 22, x1 - x0, 34, C.tealLight, C.tealDark, 3, 4));
    // positions of the written values inside the bar (linear scale lo..hi)
    const P = (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
    if (i === 3) {
      o.push(t(x0, y + 16, '10', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
      o.push(t(x1, y + 16, '15', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
    } else {
      o.push(t(x0, y + 16, String(lo), { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
      o.push(t(x1, y + 16, String(hi), { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
      o.push(t(P(wlo), y + 80, i === 1 ? '2.0' : String(wlo), { size: 15, anchor: 'middle', fill: C.muted }));
      o.push(t(P(whi), y + 80, i === 1 ? '2.4' : String(whi), { size: 15, anchor: 'middle', fill: C.muted }));
      o.push(line(P(wlo), y + 56, P(wlo), y + 62, C.muted, 2));
      o.push(line(P(whi), y + 56, P(whi), y + 62, C.muted, 2));
    }
    o.push(line(x0, y + 22, x0, y + 56, C.rust, 4), line(x1, y + 22, x1, y + 56, C.rust, 4));
    o.push(t((x0 + x1) / 2, y + 45, `true boundaries ${i === 3 ? '10 to 15' : `${lo} to ${hi}`}, width ${w}`, { size: 17, weight: 700, anchor: 'middle' }));
    });
  o.push(t(450, y0 + 4 * rh + 6, 'Frequency density = frequency ÷ class width, so the width must come from the true boundaries.', { size: 16, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  return svg(W, y0 + 4 * rh + 40, 'True class boundaries and widths', o.join('\n'));
}

export const figures = [
  { name: '01-class-boundaries', after: '## Histograms and class boundaries', svg: boundaries(),
    alt: 'Four class intervals drawn as bars with their true boundaries. Data recorded to the nearest whole unit and written 10 to 14 has boundaries 9.5 to 14.5 and width 5. Nearest 0.1, written 2.0 to 2.4, has boundaries 1.95 to 2.45 and width 0.5. Age in completed years, written 20 to 29, has boundaries 20 to 30 and width 10. Inequality form 10 up to but not including 15 has boundaries 10 to 15 and width 5.',
    caption: 'The way the data was recorded decides the true class boundaries, and so the class width.' },
];
