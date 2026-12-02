import { C, svg, panel, t, line, dash, dot, circ, box, dim, curve, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-analogue-and-digital-signals');
export { slug, figures };

// 01 sampling and quantising
{
  const ox = 110, oy = 450, step = 60, nl = 4, H = step * nl;
  let s = panel(30, 110, 840, 420);
  // level grid
  for (let k = 0; k < nl; k++) s += line(ox, oy - (k + 0.5) * step, ox + 660, oy - (k + 0.5) * step, C.panelEdge, 1.5);
  s += baseAxes(ox, oy, 700, H + 40, 'time', 'voltage');
  const v = (x) => H / 2 + 100 * Math.sin((2 * Math.PI * x) / 330 + 0.5);
  s += curve(v, 0, 660, ox, oy, 1, 1, C.tealDark, 4, 220);
  const dx = 55;
  for (let x = dx; x <= 660; x += dx) {
    const q = (Math.floor(v(x) / step) + 0.5) * step;
    s += line(ox + x, oy - v(x), ox + x, oy - q, C.rust, 2.5);
    s += dot(ox + x, oy - v(x), C.mustard, 7) + circ(ox + x, oy - q, 6, '#ffffff', C.rust, 3);
  }
  s += dim(ox + dx * 4, oy + 20, ox + dx * 5, oy + 20, 'sampling interval', { ly: oy + 48, size: 16 });
  s += dim(ox + 685, oy - 1.5 * step, ox + 685, oy - 2.5 * step, '', {});
  s += t(ox + 698, oy - 2 * step + 6, 'step', { size: 16, weight: 700 });
  s += t(ox + 60, 156, 'curve: the analogue signal', { size: 16, weight: 700, fill: C.tealDark });
  s += t(ox + 60, 178, 'yellow dots: samples; open dots: quantised levels', { size: 16, weight: 700, fill: C.rust });
  s += box(30, 545, 840, 100, ['Sampling rate sets the detail in time; bits per sample set the detail in voltage.', 'n bits give 2ⁿ levels (shown: 4 levels, n = 2); step size = input range / 2ⁿ.', 'Each extra bit doubles the levels and halves the step size.'], { size: 17, weight: 600, lh: 28 });
  add('01-sampling-quantising',
    svg(900, 670, 'Sampling and quantising a signal', s),
    'A smooth analogue voltage curve against time is sampled at regular intervals. Each sample, shown as a yellow dot on the curve, is rounded to the nearest of four horizontal quantisation levels, shown as an open dot. The vertical gap between two levels is the step size.',
    'Conversion samples the signal at regular intervals and rounds each sample to one of 2ⁿ levels; the sampling rate sets detail in time and the number of bits sets detail in voltage.',
    '## Analogue-to-digital conversion step by step');
}
