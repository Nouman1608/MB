import { C, svg, panel, t, rt, ray, dash, line, make, rect, resV, cellV, jn, wire, circ } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-potential-dividers');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  b += t(450, 138, 'Potential divider', { size: 19, weight: 700, anchor: 'middle' });
  const top = 190, bot = 440, cx = 480, mid = 315;
  b += wire([[250, top], [cx, top]]) + wire([[250, bot], [cx, bot]]) + wire([[250, top], [250, 285]]) + wire([[250, 355], [250, bot]]) + cellV(250, 320);
  b += wire([[cx, top], [cx, 225]]) + resV(cx, 255, 60, 28) + wire([[cx, 285], [cx, mid]]) + wire([[cx, mid], [cx, 345]]) + resV(cx, 375, 60, 28) + wire([[cx, 405], [cx, bot]]);
  b += jn(cx, mid) + jn(cx, bot);
  b += wire([[cx, mid], [680, mid]]) + wire([[cx, bot], [680, bot]]) + circ(680, mid, 6, '#ffffff', C.ink, 3) + circ(680, bot, 6, '#ffffff', C.ink, 3);
  b += ray(716, mid + 8, 716, bot - 8, C.rust, 3.5) + ray(716, bot - 8, 716, mid + 8, C.rust, 3.5);
  b += rt(740, 380, 'V_{out} = 1.6 V', { size: 17, weight: 700, fill: C.rust });
  b += rt(cx + 40, 262, 'R_{1} = 3.3 kΩ', { size: 16, weight: 700 }) + rt(cx + 40, 382, 'R_{2} = 1.2 kΩ', { size: 16, weight: 700 });
  b += rt(120, 325, 'V_{in} = 6.0 V', { size: 17, weight: 700, anchor: 'start' });
  b += rt(450, 492, 'V_{out} = V_{in} × R_{2} / (R_{1} + R_{2}) = 6.0 × 1.2 ÷ 4.5 = 1.6 V', { size: 17, weight: 700, anchor: 'middle' });
  add('01-divider-example',
    svg(900, 560, 'Potential divider example', b),
    'A 6.0 volt cell connected across two resistors in series, 3.3 kilohms above 1.2 kilohms. The output is taken across the lower resistor and is 1.6 volts.',
    'A 6.0 V supply across 3.3 kΩ and 1.2 kΩ in series: the output across the 1.2 kΩ resistor is 6.0 × 1.2 ÷ 4.5 = 1.6 V.',
    '## The principle of a potential divider');
}
