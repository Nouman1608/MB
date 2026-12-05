// Hard disk access time (revision notes 4.7.4): access time = seek time + rotational latency. Numbers recomputed here.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-external-hardware-devices';
export const keys = ['7,200', '8.33', '4.17', '13.17'];

const rev = (60 / 7200) * 1000;           // ms per revolution
const lat = rev / 2;
const seek = 9;
const acc = seek + lat;
assert.equal(rev.toFixed(2), '8.33'); assert.equal(lat.toFixed(2), '4.17'); assert.equal(acc.toFixed(2), '13.17');

let b = panel(30, 110, 840, 150);
b += t(60, 148, 'One revolution at 7,200 rpm', { size: 20, weight: 700 });
b += ctext(450, 196, '60 ÷ 7,200 s = 8.33 ms', { size: 24, weight: 700, fill: C.tealDark });
b += ctext(450, 236, 'Average rotational latency = half a revolution = 4.17 ms', { size: 19 });
b += panel(30, 280, 840, 250);
b += t(60, 318, 'Access time = seek time + rotational latency', { size: 20, weight: 700 });
const x0 = 80, scale = 760 / acc;   // px per ms
const w1 = seek * scale, w2 = lat * scale;
b += `<rect x="${x0}" y="360" width="${w1}" height="70" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>`;
b += `<rect x="${x0 + w1}" y="360" width="${w2}" height="70" fill="${C.tealLight}" stroke="${C.ink}" stroke-width="2.5"/>`;
b += ctext(x0 + w1 / 2, 392, 'Seek time', { size: 20, weight: 700 });
b += ctext(x0 + w1 / 2, 418, '9 ms (average)', { size: 18 });
b += ctext(x0 + w1 + w2 / 2, 392, 'Latency', { size: 20, weight: 700 });
b += ctext(x0 + w1 + w2 / 2, 418, '4.17 ms', { size: 18 });
b += ctext(450, 478, '9 + 4.17 = about 13.17 ms access time', { size: 22, weight: 700, fill: C.rust });
export const figures = [{
  name: '01-hard-disk-access-time',
  after: '## Hard disk',
  svg: svg(W, 560, 'Hard disk access time', b),
  alt: 'One revolution at 7,200 rpm takes 60 divided by 7,200 seconds, 8.33 ms, so the average rotational latency is half of that, 4.17 ms. A bar shows access time as the 9 ms average seek time plus the 4.17 ms latency, about 13.17 ms.',
  caption: 'Hard disk access time at 7,200 rpm with a 9 ms average seek: 9 + 4.17, about 13.17 ms.',
}];
