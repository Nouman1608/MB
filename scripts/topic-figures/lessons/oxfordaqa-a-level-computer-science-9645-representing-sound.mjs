// Recording and playback chain with the file-size formula (revision notes).
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-representing-sound';
assert.equal(44100 * 16 * 10, 7056000); assert.equal(7056000 / 8, 882000);
const steps = [['Microphone', 'analogue signal', '#ffffff'], ['ADC', 'samples at the rate,\nset resolution', C.cream], ['Stored', 'binary numbers', C.tealLight], ['DAC', 'numbers to analogue\nsignal', C.cream], ['Amplifier +\nspeaker', 'sound', '#ffffff']];
let body = '';
const bw = 140, gap = 30, x0 = 40;
steps.forEach(([a, b, f], i) => {
  const x = x0 + i * (bw + gap);
  body += cell(x, 150, bw, 80, a.split('\n'), { size: 18, weight: 700, fill: f });
  body += ctext(x + bw / 2, 262, b.split('\n'), { size: 15, fill: C.muted });
  body += t(x + bw / 2, 140, `${i + 1}`, { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' });
  if (i < 4) body += arr(x + bw + 3, 190, x + bw + gap - 3, 190);
});
body += ctext(450, 334, 'Recording uses the ADC;  playback uses the DAC.', { size: 18, weight: 700, fill: C.tealDark });
body += cell(100, 370, 700, 120, [], { fill: '#ffffff', edge: C.panelEdge });
body += ctext(450, 404, 'File size (bits) = rate (Hz) × resolution (bits) × seconds, then ÷ 8 for bytes', { size: 18, weight: 700 });
body += ctext(450, 440, '44,100 × 16 × 10 = 7,056,000 bits', { size: 19 });
body += ctext(450, 470, '7,056,000 ÷ 8 = 882,000 bytes', { size: 19 });
export const figures = [{
  name: '01-recording-playback-chain',
  after: '## Sampling',
  svg: svg(W, 530, 'Recording and playback chain', body),
  alt: 'Five steps left to right: microphone makes an analogue signal, the ADC samples it, the binary numbers are stored, the DAC converts them back to an analogue signal, and an amplifier and speaker produce sound. Below, the formula bits equals rate times resolution times seconds, with 44,100 times 16 times 10 equal to 7,056,000 bits or 882,000 bytes.',
  caption: 'The ADC is used in recording and the DAC in playback; file size in bits = rate × resolution × seconds, divided by 8 for bytes.',
}];
