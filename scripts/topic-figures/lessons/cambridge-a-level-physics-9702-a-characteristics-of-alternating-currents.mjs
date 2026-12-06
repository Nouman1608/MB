import { C, svg, panel, t, rt, poly, dash, make, ax, line } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-characteristics-of-alternating-currents');
export { slug, figures };
{
  const X0 = 150, T = 560, A = 105;
  const xs = []; for (let i = 0; i <= T; i += 4) xs.push(i);
  let b = panel(30, 96, 840, 610);
  const y1 = 280;
  b += ax(X0, y1, T + 40, 145, '', 'I');
  b += poly(xs.map((i) => [X0 + i, y1 - A * Math.sin((2 * Math.PI * i) / T)]), C.rust, 4.5);
  const rms = A / Math.SQRT2;
  b += dash(X0, y1 - rms, X0 + T + 4, y1 - rms, C.tealDark, 2.5);
  b += rt(X0 + T + 12, y1 - rms + 6, 'I_{0}/√2', { size: 17, weight: 700, fill: C.tealDark });
  b += rt(X0 + T + 12, y1 - rms + 26, '≈ 0.71 I_{0}', { size: 15, weight: 700, fill: C.tealDark });
  b += rt(X0 - 10, y1 - A + 6, 'I_{0}', { size: 18, weight: 700, anchor: 'end' });
  b += t(X0 - 10, y1 + 6, '0', { size: 16, weight: 700, anchor: 'end' });
  const y2 = 600, Pm = 150;
  b += ax(X0, y2, T + 40, 170, '', 'P');
  b += poly(xs.map((i) => [X0 + i, y2 - Pm * Math.sin((2 * Math.PI * i) / T) ** 2]), C.blue, 4.5);
  b += dash(X0, y2 - Pm / 2, X0 + T + 4, y2 - Pm / 2, C.tealDark, 2.5);
  b += rt(X0 - 10, y2 - Pm + 6, 'P_{0}', { size: 18, weight: 700, anchor: 'end' }) + rt(X0 - 10, y2 - Pm / 2 + 6, 'P_{0}/2', { size: 17, weight: 700, anchor: 'end' });
  b += t(X0 + T + 12, y2 - Pm / 2 + 6, 'mean', { size: 16, weight: 700, fill: C.tealDark }) + t(X0 + T + 12, y2 - Pm / 2 + 26, 'power', { size: 16, weight: 700, fill: C.tealDark });
  for (const [i, l] of [[T / 4, 'T/4'], [T / 2, 'T/2'], [(3 * T) / 4, '3T/4'], [T, 'T']]) {
    b += dash(X0 + i, y1 + 8 + (i === T / 2 || i === T ? 0 : 0), X0 + i, y2 - 4, C.panelEdge, 1.8);
    b += t(X0 + i, y2 + 30, l, { size: 17, weight: 700, anchor: 'middle' });
  }
  b += t(X0, y2 + 30, '0', { size: 17, weight: 700, anchor: 'middle' });
  b += t(X0 + T + 40, y2 + 56, 'time', { size: 17, weight: 700, anchor: 'end' });
  b += t(450, 748, 'Power in a resistor is I²R: never negative, pulses at 2f, and its mean is half its peak.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-current-and-power-waveforms',
    svg(900, 780, 'A.c. current and power in a resistor', b),
    'Two graphs on the same time axis. Top: current I against time, a sine curve starting at zero and rising, reaching peak I0 at T over 4, zero at T over 2, minus I0 at 3T over 4 and zero at T, with a dashed horizontal line at the r.m.s. value of I0 over root 2, about 0.71 of the peak. Bottom: power in a resistor against time, never below zero, touching zero twice per cycle with peaks P0 equal to I0 squared R at T over 4 and 3T over 4, and a dashed mean power line at P0 over 2. Two power humps fit in one current cycle.',
    'In a resistor the power never goes negative, pulses at twice the current frequency and averages half its peak value, which is why the r.m.s. current is I₀/√2.',
    '## Why the mean power is half the peak power');
}
