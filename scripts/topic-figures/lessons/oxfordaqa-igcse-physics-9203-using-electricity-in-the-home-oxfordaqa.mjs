import { C, svg, panel, t, tl, line, dash, path, ray, dim, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-using-electricity-in-the-home-oxfordaqa');
export { slug, figures };

// 01 oscilloscope traces of dc and ac
{
  const x0 = 70, y0 = 300;
  const axes = (ox) => ray(ox, 400, ox, 190, C.ink, 3) + ray(ox, y0, ox + 340, y0, C.ink, 3) + t(ox - 8, 182, 'pd', { size: 17, weight: 700 }) + t(ox + 340, y0 + 28, 'time', { size: 17, weight: 700, anchor: 'end' });
  let a = axes(x0) + line(x0, 225, x0 + 330, 225, C.rust, 4.5);
  a += t(x0 + 180, 205, 'flat horizontal line', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }) + t(x0 + 180, 355, 'current always in the same direction', { size: 16, anchor: 'middle', fill: C.muted });
  const ox = 500, per = 140, am = 70;
  let d = '';
  for (let x = 0; x <= 2 * per; x += 2) d += (d ? 'L' : 'M') + (ox + x) + ',' + (y0 - am * Math.sin((2 * Math.PI * x) / per)).toFixed(1);
  let b = axes(ox) + path(d, { stroke: C.rust, w: 4.5 });
  b += dim(ox, 385, ox + per, 385, 'period', { ly: 412, size: 17, color: C.tealDark }) + dim(ox + per / 4 + per, y0, ox + per / 4 + per, y0 - am + 2, '', { color: C.olive }) + t(ox + per / 4 + per, y0 - am - 12, 'peak pd', { size: 16, weight: 700, anchor: 'middle', fill: C.olive });
  b += t(ox + 170, 358, 'current repeatedly changes direction', { size: 16, anchor: 'middle', fill: C.muted }).replace(/y="358"/, 'y="440"');
  add('01-dc-ac-traces',
    svg(900, 590, 'Direct and alternating current',
      panel(30, 110, 410, 360) + t(235, 145, 'dc: cells and batteries', { size: 19, weight: 700, anchor: 'middle' }) + a +
      panel(460, 110, 410, 360) + t(665, 145, 'ac: the mains supply', { size: 19, weight: 700, anchor: 'middle' }) + b +
      box(30, 485, 840, 90, ['Frequency = 1 ÷ period, with the period in seconds.', 'Peak pd is measured from the centre line, not peak to peak.'], { size: 18, lh: 30 })),
    'Two oscilloscope traces. Direct current from a cell gives a flat horizontal line with the current always in the same direction. Alternating current gives a wave that crosses the zero line, with the period of one complete cycle and the peak pd measured from the centre line marked.',
    'A dc trace is a flat line; an ac trace is a wave that crosses the centre line.',
    '## Reading an oscilloscope trace');
}
