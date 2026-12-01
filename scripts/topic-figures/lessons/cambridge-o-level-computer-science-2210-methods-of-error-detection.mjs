import { C, svg, tx, pill, dline, line, panel, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-methods-of-error-detection';
export const figures = [];

{
  let b = '';
  const sx = 120, rx = 780; // lifeline x positions
  b += pill(sx - 80, 105, 160, 46, ['Sender'], { fill: C.cream, edge: C.olive, size: 19 });
  b += pill(rx - 80, 105, 160, 46, ['Receiver'], { fill: C.tealLight, edge: C.tealDark, size: 19 });
  b += line(sx, 151, sx, 470, C.muted, 3);
  b += line(rx, 151, rx, 470, C.muted, 3);
  // 1 send
  b += dline(sx + 4, 205, rx - 6, 205);
  b += tx(450, 190, '1  Sends the data and starts a timer', { size: 17, weight: 700, anchor: 'middle' });
  b += tx(rx - 20, 235, '2  Checks the data for errors', { size: 16, anchor: 'end', fill: C.tealDark, weight: 600 });
  // 3 no error
  b += dline(rx - 6, 285, sx + 4, 285, { color: C.tealDark, marker: 'ahT' });
  b += tx(450, 270, '3  If there is no error: positive acknowledgement', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  // 4 error
  b += dline(rx - 6, 345, sx + 4, 345, { color: C.rust, marker: 'ahR' });
  b += tx(450, 330, '4  If there is an error: negative acknowledgement', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += dline(sx + 4, 385, rx - 6, 385, { color: C.rust, marker: 'ahR', dash: '8 6' });
  b += tx(450, 375, 'then the sender sends the data again', { size: 16, anchor: 'middle', fill: C.rust });
  // 5 timeout
  b += tx(sx + 20, 435, '5  No reply before the timeout: the sender sends the data again', { size: 16, weight: 700, fill: C.olive });
  const p = textPanel(30, 490, 840, ['This continues until a positive acknowledgement is received. ARQ combines detection (by another method, such as a parity check or checksum) with automatic resending.'], { size: 16 });
  b += p.svg;
  figures.push({
    name: '01-arq-sequence',
    svg: svg(900, 490 + p.height + 30, 'Automatic repeat query (ARQ)', b),
    alt: 'Sequence between a sender and a receiver. The sender transmits data and starts a timer. The receiver checks for errors. With no error it sends a positive acknowledgement. With an error it sends a negative acknowledgement and the sender sends the data again. If no acknowledgement arrives before the timeout, the sender sends the data again.',
    caption: 'ARQ: acknowledgements and a timeout make sure data arrives without error.',
    after: '## Automatic repeat query (ARQ)',
  });
}
