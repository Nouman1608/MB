import { svg } from '../style.mjs';
import { C, W, T, card, tc, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-audio-editing';

let b = tc(450, 124, ['File size (bits) = sampling rate × resolution × channels × seconds'], { size: 22, weight: 700, fill: C.tealDark });
b += tc(450, 154, ['Divide by 8 for bytes'], { size: 18, fill: C.muted });
const vals = [['Sampling rate', '22,050 Hz'], ['Resolution', '16 bits'], ['Channels', '1 (mono)'], ['Time', '60 seconds']];
vals.forEach(([h, v], i) => {
  const x = 20 + i * 225;
  b += card(x, 184, 185, h, v, { h: 92, align: 'center', size: 22, headSize: 17, fill: C.tealLight, edge: C.tealDark }).svg;
  if (i < 3) b += T(x + 205, 240, '×', { size: 30, weight: 700, anchor: 'middle' });
});
b += `<path d="M112 280 V294 H788 V280" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
b += arrow(450, 294, 450, 322);
b += card(150, 324, 600, '', '22,050 × 16 × 1 × 60 = 21,168,000 bits', { h: 54, align: 'center', size: 22, fill: C.panel, edge: C.tealDark }).svg;
b += arrow(450, 378, 450, 420);
b += card(150, 422, 600, '', '÷ 8 = 2,646,000 bytes, about 2.6 MB', { h: 54, align: 'center', size: 22, fill: C.cream, edge: C.olive }).svg;
b += arrow(450, 476, 450, 520);
b += card(150, 522, 600, 'Same clip in stereo (2 channels)', '2 × 2,646,000 = 5,292,000 bytes, about 5.3 MB', { h: 84, align: 'center', size: 20, fill: C.panel, edge: C.panelEdge }).svg;

export const figures = [{
  name: '01-file-size-sum',
  after: '## How sound becomes a file',
  svg: svg(W, 640, 'Working out an audio file size', b),
  alt: 'Audio file size in bits is sampling rate times resolution times channels times seconds, divided by 8 for bytes. For 22,050 Hz, 16 bits, 1 channel and 60 seconds: 22,050 × 16 × 1 × 60 = 21,168,000 bits, which is 2,646,000 bytes or about 2.6 MB. The same clip in stereo is 5,292,000 bytes, about 5.3 MB.',
  caption: 'File size = rate × resolution × channels × seconds, divided by 8 for bytes. A 60-second mono clip at 22,050 Hz and 16 bits is about 2.6 MB; in stereo it doubles to about 5.3 MB.',
}];
