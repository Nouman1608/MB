// Figure for OxfordAQA A-level Biology 9610 Control of heart rate (3.4.8): path of the wave of excitation.
import { C, svg, t, arrow } from '../style.mjs';
import { note } from '../shapes.mjs';
import { box } from './_oaqa-bio-helpers.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-control-of-heart-rate';
const W = 900;

function fig() {
  const o = [];
  const steps = [
    ['SAN', 'starts the wave (pacemaker)', C.cream, C.olive],
    ['Atria', 'contract together', C.tealLight, C.tealDark],
    ['AVN', 'delays the wave', C.cream, C.olive],
    ['Bundle of His', 'down the septum', C.tealLight, C.tealDark],
    ['Purkinje tissue', 'through ventricle walls', C.cream, C.olive],
    ['Ventricles', 'contract', C.tealLight, C.tealDark],
  ];
  const w = 118, gap = 22, x0 = 40, y = 140;
  steps.forEach(([a, b, f, e], i) => {
    const x = x0 + i * (w + gap);
    box(o, x, y, w, 110, i === 3 ? ['Bundle', 'of His'] : i === 4 ? ['Purkinje', 'tissue'] : [a], f, e, { size: 18, weight: 700 });
    const words = b.split(' ');
    const half = Math.ceil(words.length / 2);
    [words.slice(0, half).join(' '), words.slice(half).join(' ')].filter(Boolean).forEach((l, k) =>
      o.push(t(x + w / 2, y + 138 + k * 22, l, { size: 16, anchor: 'middle' })));
    if (i < steps.length - 1) o.push(arrow(x + w + 2, y + 55, x + w + gap - 2, y + 55, { w: 3 }));
  });
  o.push(t(450, 340, 'A layer of non-conducting tissue between atria and ventricles blocks the wave,', { size: 17, anchor: 'middle', weight: 700, fill: C.rust }));
  o.push(t(450, 364, 'so the AVN is the only route to the ventricles.', { size: 17, anchor: 'middle', weight: 700, fill: C.rust }));
  const n = note(40, 394, 820, [
    'Why the delay at the AVN matters',
    ['The atria finish contracting and the ventricles fill with blood before they contract.', { fill: C.tealDark }],
    'Heart rate from an ECG: beats per minute = 60 / R-R interval (0.8 s gives 75 beats per minute).',
  ]);
  o.push(n.svg);
  return svg(W, 394 + n.height + 40, 'One heartbeat in order', o.join('\n'), 'Cardiac muscle is myogenic: the heart starts its own beat');
}

export const figures = [
  { name: '01-beat-in-order', after: '## Myogenic stimulation', svg: fig(),
    alt: 'A left-to-right chain of six boxes showing the path of one heartbeat: the sinoatrial node starts the wave, the atria contract together, the atrioventricular node delays the wave, the bundle of His carries it down the septum, Purkinje tissue spreads it through the ventricle walls, and the ventricles contract. A note says a non-conducting layer between atria and ventricles makes the AVN the only route, and that the delay lets the ventricles fill. It also gives heart rate as 60 divided by the R-R interval, so 0.8 s gives 75 beats per minute.',
    caption: 'The wave passes SAN, atria, AVN, bundle of His, Purkinje tissue, ventricles.' },
];
