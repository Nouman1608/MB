import { C, svg, panel, t, tl, line, path, dash, baseAxes, box, poly, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
import { badge } from '../style.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-kinetic-theory');
export { slug, figures };

// 01 heating curve
{
  const ox = 110, oy = 430;
  const pts = [[ox, 400], [220, 330], [290, 330], [500, 230], [690, 230], [790, 172]];
  let a = baseAxes(ox, oy, 700, 310, 'time', 'temperature') + poly(pts, C.rust, 4.5);
  a += dash(220, 330, 290, 330, C.rust, 2) ;
  a += t(236, 358, 'melting point', { size: 16, weight: 700, fill: C.tealDark }) + t(596, 258, 'boiling point', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
  a += badge(140, 350, 14, '1') + badge(255, 302, 14, '2') + badge(372, 262, 14, '3') + badge(595, 203, 14, '4') + badge(735, 186, 14, '5');
  const key = [['Rising (solid)', 'vibrating faster'], ['Flat at melting point', 'breaking free of fixed positions'], ['Rising (liquid)', 'moving faster around each other'], ['Flat at boiling point (longest)', 'separating completely'], ['Rising (gas)', 'moving faster still']];
  let k = panel(30, 492, 840, 190);
  key.forEach((r, i) => { k += badge(64, 528 + i * 32, 12, String(i + 1)) + t(88, 534 + i * 32, r[0] + ': ' + r[1], { size: 17 }); });
  add('01-heating-curve',
    svg(900, 780, 'Temperature-time graph for heating', a + k + box(30, 695, 840, 70, ['At constant power a gentler slope means a larger specific heat capacity.', 'The boiling plateau is longer than the melting plateau because L_V is larger than L_F.'], { size: 17, lh: 28 })),
    'Temperature-time graph for a substance heated at constant power. It rises as a solid, is flat at the melting point, rises as a liquid with a gentler slope, is flat for longer at the boiling point, then rises as a gas. Five numbered sections are described below the graph.',
    'The flat sections are changes of state, where energy overcomes forces between particles and the temperature stays constant.',
    '## Reading a temperature–time graph');
}
