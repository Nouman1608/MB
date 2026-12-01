import { C, svg, panel, t, tl, line, rect, poly, ray, dim, hatch, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-sound-and-ultrasound-oxfordaqa');
export { slug, figures };

// 01 echo ranging
{
  let a = rect(50, 185, 90, 90, C.tealLight, C.tealDark, 3, 10) + tl(95, 224, ['source and', 'detector'], { size: 15, weight: 700, anchor: 'middle' }, 20);
  a += rect(770, 150, 16, 170, '#d9dfe6', C.ink, 3);
  for (let y = 160; y < 320; y += 18) a += line(786, y, 800, y + 11, C.ink, 1.5);
  a += t(778, 140, 'boundary', { size: 16, weight: 700, anchor: 'middle' });
  a += ray(142, 212, 764, 212, C.rust, 4) + t(450, 200, 'pulse sent', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  a += ray(764, 250, 142, 250, C.tealDark, 4) + t(450, 278, 'echo returns', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  a += dim(142, 312, 770, 312, 'distance d to the boundary', { ly: 335, size: 17 });
  let b = ray(60, 475, 840, 475, C.ink, 3) + t(840, 500, 'time', { size: 16, weight: 700, anchor: 'end' });
  b += poly([[92, 475], [100, 420], [108, 475]], C.rust, 3.5) + t(100, 410, 'transmitted pulse', { size: 15, weight: 700, anchor: 'start', fill: C.rust }).replace('x="100"', 'x="115"').replace('y="410"', 'y="440"');
  b += poly([[592, 475], [600, 448], [608, 475]], C.tealDark, 3.5) + t(615, 450, 'echo', { size: 15, weight: 700, fill: C.tealDark });
  b += dim(100, 500, 600, 500, 'echo time', { ly: 525, size: 16 });
  add('01-echo-ranging',
    svg(900, 690, 'Measuring distance with an echo',
      panel(20, 110, 860, 250) + a + panel(20, 375, 860, 175) + b +
      box(20, 565, 860, 105, ['Total path = speed × time, so distance = speed × (echo time) ÷ 2.', 'Halve the echo time: the pulse travels to the boundary and back.'], { size: 18, lh: 32 })),
    'A source and detector sends a pulse to a boundary and receives the echo. Below, a trace shows the transmitted pulse and the later, smaller echo, with the echo time marked between them. The distance to the boundary is the speed multiplied by the echo time, divided by two.',
    'The echo travels to the boundary and back, so the distance is speed × echo time ÷ 2.',
    '## Echoes');
}
