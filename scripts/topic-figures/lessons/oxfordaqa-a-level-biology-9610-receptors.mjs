// Figure for OxfordAQA A-level Biology 9610 Receptors (3.4.2): Pacinian corpuscle generator potential against pressure.
// Values are the study guide's worked example 1 (resting -70 mV, threshold -55 mV; +4, +9, +15, +21, +22 mV).
import { C, svg, t } from '../style.mjs';
import { axes, dash, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-receptors';
const W = 900;

function fig() {
  const o = [];
  const x0 = 110, y0 = 400, wd = 720, h = 280, k = 10; // 10 px per mV
  const data = [[1, 4], [2, 9], [3, 15], [4, 21], [5, 22]];
  const bx = (i) => x0 + 50 + i * 130;
  [0, 5, 10, 15, 20].forEach((mv) => {
    o.push(t(x0 - 12, y0 - mv * k + 6, (mv ? '+' + mv : '0'), { size: 16, anchor: 'end' }));
  });
  data.forEach(([p, mv], i) => {
    const hit = mv >= 15;
    o.push(rect(bx(i), y0 - mv * k, 90, mv * k, hit ? C.tealLight : '#dfe9f6', hit ? C.tealDark : C.blue, 3, 4));
    o.push(t(bx(i) + 45, y0 - mv * k - 10, '+' + mv + ' mV', { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(bx(i) + 45, y0 + 26, p + ' kPa', { size: 17, anchor: 'middle' }));
  });
  o.push(axes(x0, y0, wd, h, '', 'Generator potential / mV'));
  o.push(t(x0 + wd / 2, y0 + 62, 'Pressure on the corpuscle', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(dash(x0, y0 - 15 * k, x0 + wd - 10, y0 - 15 * k, C.rust, 3));
  o.push(t(x0 + 14, y0 - 15 * k - 34, 'threshold: +15 mV needed', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(x0 + 14, y0 - 15 * k - 12, '(-70 mV to -55 mV)', { size: 16, fill: C.rust }));
  o.push(t(bx(0) + 45, y0 - 90, 'below threshold:', { size: 15, anchor: 'middle', fill: C.blue }));
  o.push(t(bx(0) + 45, y0 - 70, 'no action potential', { size: 15, anchor: 'middle', fill: C.blue }));
  const n = note(40, 490, 820, [
    'Reading the bars',
    ['At 3 kPa the threshold is just reached; at 4 kPa action potentials are more frequent.', { fill: C.tealDark }],
    'From 4 to 5 kPa the rise is only +1 mV, because nearly all the sodium channels are already open.',
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Generator potential and the threshold', o.join('\n'));
}

export const figures = [
  { name: '01-generator-potential', after: '## The Pacinian corpuscle', svg: fig(),
    alt: 'Bar chart of the generator potential of a Pacinian corpuscle at five pressures: plus 4 millivolts at 1 kPa, plus 9 at 2 kPa, plus 15 at 3 kPa, plus 21 at 4 kPa and plus 22 at 5 kPa. A dashed line marks the threshold, a depolarisation of plus 15 millivolts, from a resting potential of minus 70 to a threshold of minus 55 millivolts. The first two bars are below threshold so there is no action potential; at 3 kPa the threshold is just reached and at 4 kPa action potentials are more frequent. The rise from 4 to 5 kPa is only 1 millivolt because nearly all the sodium channels are already open.',
    caption: 'A larger stimulus gives a larger generator potential; the action potential only starts once the +15 mV threshold is reached.' },
];


