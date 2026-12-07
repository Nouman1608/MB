import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, circ, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-production-and-use-of-ultrasound');
export { slug, figures };
{
  let b = panel(30, 100, 840, 470);
  b += t(450, 138, 'An ultrasound pulse and its echo', { size: 19, weight: 700, anchor: 'middle' });
  b += rect(260, 190, 100, 34, '#cbbf9f', C.ink, 2.5) + t(310, 212, 'transducer', { size: 15, weight: 700, anchor: 'middle' });
  b += rect(260, 224, 100, 14, '#d8efe9', C.ink, 2) + t(375, 230, 'coupling gel', { size: 14, anchor: 'start' });
  b += rect(160, 238, 300, 280, '#f1efe6', C.ink, 2.5);
  b += t(185, 262, 'body', { size: 15, fill: C.muted });
  b += line(160, 440, 460, 440, C.ink, 4) + t(480, 446, 'boundary between tissues', { size: 15, weight: 700, anchor: 'start' });
  b += ray(290, 240, 290, 430, C.blue, 4.5) + ray(330, 430, 330, 244, C.rust, 4.5);
  b += t(272, 340, 'pulse', { size: 15, weight: 700, fill: C.blue, anchor: 'end' }) + t(348, 340, 'echo', { size: 15, weight: 700, fill: C.rust, anchor: 'start' });
  b += ray(140, 240, 140, 438, C.ink, 2.5) + ray(140, 438, 140, 240, C.ink, 2.5) + t(126, 348, 'd', { size: 20, weight: 700, anchor: 'end' });
  b += t(650, 270, 'time delay t for the', { size: 16, anchor: 'middle' }) + t(650, 292, 'pulse to go there and back', { size: 16, anchor: 'middle' });
  b += t(650, 340, 'd = ct / 2', { size: 24, weight: 700, anchor: 'middle' });
  b += t(650, 380, 'c = speed of ultrasound', { size: 15, fill: C.muted, anchor: 'middle' });
  b += t(450, 546, 'gel matters: at an air–skin boundary about 0.999 of the intensity is reflected', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-pulse-and-echo-depth',
    svg(900, 600, 'Ultrasound echoes', b),
    'A transducer on the skin with a layer of coupling gel sends a pulse down into the body to a boundary between two tissues; the echo returns to the transducer. The depth d of the boundary is the speed of ultrasound times the echo time divided by two.',
    'An ultrasound pulse travels to a boundary and the echo returns; the time delay t gives the depth d = ct/2.',
    '## How echoes give diagnostic information');
}
