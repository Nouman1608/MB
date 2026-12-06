import { C, svg, panel, t, rt, poly, dash, make, line } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-rectification-and-smoothing');
export { slug, figures };
{
  const X0 = 150, T = 300, A = 58, N = 600;
  const xs = []; for (let i = 0; i <= N; i += 3) xs.push(i);
  const sinv = (i) => Math.sin((2 * Math.PI * i) / T);
  let b = '';
  const sm = []; { let v = 0; const RC = 330; for (let i = 0; i <= N; i += 1) { const inp = Math.abs(sinv(i)); v = Math.max(inp, v * Math.exp(-1 / RC)); sm.push(v); } }
  const rows = [
    { y: 220, title: 'Half-wave rectifier (one diode)', f: (i) => Math.max(0, sinv(i)), note: 'one hump per cycle, gaps of zero' },
    { y: 440, title: 'Full-wave rectifier (bridge of four diodes)', f: (i) => Math.abs(sinv(i)), note: 'two humps per cycle, no gaps' },
    { y: 660, title: 'Full-wave with a smoothing capacitor', f: (i) => sm[i], note: '' },
  ];
  for (const r of rows) {
    b += panel(30, r.y - 108, 840, 200);
    b += t(56, r.y - 80, r.title, { size: 18, weight: 700 });
    if (r.note) b += t(844, r.y - 80, r.note, { size: 15, fill: C.muted, anchor: 'end' });
    b += line(X0, r.y, X0 + N + 50, r.y, C.ink, 2.5) + line(X0, r.y - A - 8, X0, r.y + 6, C.ink, 2.5);
    b += t(X0 - 12, r.y - A + 6, 'V', { size: 16, weight: 700, anchor: 'end' }) + t(X0 + N + 50, r.y + 24, 'time', { size: 15, weight: 700, anchor: 'end' });
    b += poly(xs.map((i) => [X0 + i, r.y - A * sinv(i)]), C.muted, 2).replace('<polyline', '<polyline stroke-dasharray="7 6"');
    b += poly(xs.map((i) => [X0 + i, r.y - A * r.f(i)]), C.rust, 4);
  }
  // ripple bracket on the smoothed trace between first peak (i=75) and the minimum before the next pulse
  const y3 = 660; let imin = 80, vmin = 1; for (let i = 80; i < 200; i++) if (sm[i] < vmin) { vmin = sm[i]; imin = i; }
  const bx = X0 + 640;
  b += dash(X0 + 75, y3 - A, bx, y3 - A, C.tealDark, 2) + dash(X0 + imin, y3 - A * vmin, bx, y3 - A * vmin, C.tealDark, 2);
  b += line(bx, y3 - A, bx, y3 - A * vmin, C.tealDark, 3) + line(bx - 6, y3 - A, bx + 6, y3 - A, C.tealDark, 3) + line(bx - 6, y3 - A * vmin, bx + 6, y3 - A * vmin, C.tealDark, 3);
  b += t(bx + 14, y3 - A * (1 + vmin) / 2 + 5, 'ripple', { size: 16, weight: 700, fill: C.tealDark });
  b += t(450, 776, 'Dashed: input a.c.   Solid: output across the load.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-half-full-and-smoothed',
    svg(900, 800, 'Rectification and smoothing', b),
    'Three traces on the same time axis, each with the input a.c. as a dashed sine wave. Top: half-wave rectified output, one hump per cycle with flat zero sections between. Middle: full-wave rectified output, a hump in every half-cycle all above the axis with no gaps. Bottom: full-wave output with a smoothing capacitor, which follows each rising pulse to the peak then falls gently as the capacitor discharges until the next pulse; the small difference between maximum and minimum is the ripple.',
    'Half-wave rectification gives one hump per cycle with gaps, full-wave gives two humps per cycle with no gaps, and a smoothing capacitor in parallel with the load leaves only a small ripple.',
    '## Distinguishing the two graphically');
}
