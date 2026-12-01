import { C, svg, panel, t, tl, line, rect, poly, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-energy-transfers-and-particle-motion');
export { slug, figures };

// 01 convection current
{
  let a = rect(150, 130, 600, 340, '#ffffff', C.ink, 4);
  const loop = [[215, 395], [215, 170], [685, 170], [685, 440], [265, 440]];
  a += poly(loop.slice(0, 3), C.rust, 5) + poly(loop.slice(2), C.tealDark, 5);
  a += ray(215, 300, 215, 250, C.rust, 5) + ray(420, 170, 470, 170, C.rust, 5) + ray(685, 260, 685, 310, C.tealDark, 5) + ray(500, 440, 450, 440, C.tealDark, 5);
  a += rect(160, 400, 100, 56, '#e6b8a0', C.ink, 2.5, 6) + t(210, 434, 'heater', { size: 18, weight: 700, anchor: 'middle' });
  a += t(240, 215, 'Warm air rises', { size: 18, weight: 700, fill: C.rust }) + t(660, 215, 'Cooler air sinks', { size: 18, weight: 700, fill: C.tealDark, anchor: 'end' });
  a += tl(450, 280, ['Heated fluid: particles move faster and further apart,', 'so it expands and is less dense.', 'Cooler, denser fluid sinks to take its place.'], { size: 18, anchor: 'middle' }, 30);
  a += t(450, 400, 'convection current', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  add('01-convection-current',
    svg(900, 560, 'A convection current', a + box(150, 485, 600, 55, ['Convection happens only in fluids, not in solids.'], { size: 18 })),
    'A room with a heater near the floor on the left. Warm air rises above the heater, spreads along the ceiling, sinks as cooler denser air on the right and returns along the floor to the heater, forming a convection current.',
    'Heated fluid expands, becomes less dense and rises; cooler, denser fluid sinks, setting up a convection current.',
    '## Convection (statement a)');
}
