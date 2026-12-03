import { C, svg, panel, t, line, dash, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-digital-signal-processing');
export { slug, figures };

// 01 counter timing diagram
{
  const x0 = 200, p = 70, amp = 40, rows = [{ n: 'clock', y: 190 }, { n: 'Q₀', y: 280 }, { n: 'Q₁', y: 370 }, { n: 'Q₂', y: 460 }];
  const end = x0 + 8 * p; // 8 clock periods
  // toggle times (px from x0) on falling edges
  const clockFall = []; for (let k = 0; k < 8; k++) clockFall.push(35 + k * 70);
  const q0 = clockFall; // Q0 toggles on each clock falling edge
  const falling = (toggles) => toggles.filter((_, i) => i % 2 === 1); // 1st toggle goes high, 2nd goes low
  const q1 = falling(q0), q2 = falling(q1);
  const wave = (y, toggles, startLow = true) => {
    let d = `M${x0},${y}`; let hi = false, x = 0;
    const edges = [...toggles.filter((e) => e <= 560), 560];
    for (const e of edges) { d += ` L${x0 + e},${y - (hi ? amp : 0)}`; if (e < 560) { hi = !hi; d += ` L${x0 + e},${y - (hi ? amp : 0)}`; } }
    return `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="4" stroke-linejoin="round"/>`;
  };
  // clock: high first half of each period
  let cd = `M${x0},${rows[0].y - amp}`;
  for (let k = 0; k < 8; k++) cd += ` L${x0 + k * p + 35},${rows[0].y - amp} L${x0 + k * p + 35},${rows[0].y} L${x0 + (k + 1) * p},${rows[0].y}` + (k < 7 ? ` L${x0 + (k + 1) * p},${rows[0].y - amp}` : '');
  let s = panel(30, 110, 840, 440);
  // guides at each clock falling edge, kept clear of the count row text
  for (const e of clockFall) s += dash(x0 + e, 140, x0 + e, 505, C.panelEdge, 2);
  s += `<path d="${cd}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;
  s += wave(rows[1].y, q0) + wave(rows[2].y, q1) + wave(rows[3].y, q2);
  rows.forEach((r) => { s += t(x0 - 24, r.y - 10, r.n, { size: 22, weight: 700, anchor: 'end' }); });
  s += t(x0 - 24, rows[1].y + 14, 'weight 1', { size: 14, fill: C.muted, anchor: 'end' }) + t(x0 - 24, rows[2].y + 14, 'weight 2', { size: 14, fill: C.muted, anchor: 'end' }) + t(x0 - 24, rows[3].y + 14, 'weight 4', { size: 14, fill: C.muted, anchor: 'end' });
  // count row
  const bounds = [0, 35, 105, 175, 245, 315, 385, 455, 525, 560];
  const vals = [0, 1, 2, 3, 4, 5, 6, 7, 0];
  s += t(x0 - 24, 523, 'count', { size: 18, weight: 700, anchor: 'end' });
  vals.forEach((v, i) => { const xm = x0 + (bounds[i] + bounds[i + 1]) / 2; if (bounds[i + 1] - bounds[i] > 30) s += t(xm, 524, String(v), { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }); });
  s += box(30, 565, 840, 70, ['Each stage divides the frequency by 2: Q₀ runs at half the clock frequency, Q₁ at a quarter.', 'Binary output weights: Q₀ = 1, Q₁ = 2, Q₂ = 4, Q₃ = 8.'], { size: 17, weight: 600, lh: 28 });
  add('01-counter-timing',
    svg(900, 660, 'A binary counter: timing diagram', s),
    'Timing diagram for a three-stage binary counter with traces for the clock and the outputs Q₀, Q₁ and Q₂. Each output changes state on the falling edge of the signal before it, so Q₀ has half the clock frequency and Q₁ a quarter. The count below reads 0, 1, 2, 3, 4, 5, 6, 7 and then returns to 0.',
    'In a binary counter each output runs at half the frequency of the one before it; Q₀, Q₁ and Q₂ carry the weights 1, 2 and 4.',
    '## Sequential logic: counters');
}
