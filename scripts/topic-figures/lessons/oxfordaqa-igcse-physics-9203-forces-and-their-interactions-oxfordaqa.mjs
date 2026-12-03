import { C, svg, panel, t, tl, line, dot, path, dash, baseAxes, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-forces-and-their-interactions-oxfordaqa');
export { slug, figures };

// 01 force-extension graph for a spring
{
  const ox = 130, oy = 440;
  let a = baseAxes(ox, oy, 680, 320, 'extension', 'force');
  a += line(ox, oy, 430, 220, C.rust, 4.5) + path('M430,220 Q540,140 700,132', { stroke: C.rust, w: 4.5 });
  a += dash(430, 220, 430, oy, C.muted, 2) + dot(430, 220, C.mustard, 9);
  a += tl(430, 468, ['limit of proportionality'], { size: 17, weight: 700, anchor: 'middle' });
  // gradient triangle on the straight section
  const s = -220 / 300, P1 = [190, oy + s * 60], P2 = [340, oy + s * 210];
  a += dash(P1[0], P1[1], P2[0], P1[1], C.tealDark, 2.5) + dash(P2[0], P1[1], P2[0], P2[1], C.tealDark, 2.5);
  a += t((P1[0] + P2[0]) / 2, P1[1] + 28, 'Δe', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }) + t(P2[0] + 12, (P1[1] + P2[1]) / 2 + 6, 'ΔF', { size: 18, weight: 700, fill: C.tealDark });
  a += tl(150, 190, ['Straight line through the origin:', 'F = k × e (Hooke’s law)', 'gradient = k'], { size: 17, weight: 600, fill: C.rust }, 24);
  a += tl(560, 245, ['Beyond the limit the line curves:', 'F ÷ e is no longer constant'], { size: 17, weight: 600, fill: C.rust }, 24);
  add('01-force-extension',
    svg(900, 600, 'Force-extension graph for a spring', a + box(130, 505, 680, 70, ['With force on the y-axis, the gradient is k, so a stiffer spring has a larger k.', 'With extension on the y-axis, the gradient is 1/k.'], { size: 17, lh: 28 })),
    'Graph of force against extension for a spring. A straight line through the origin shows F = k × e, with gradient k, up to the limit of proportionality; beyond that point the line curves and force divided by extension is no longer constant.',
    'The graph is straight while Hooke’s law holds; the gradient is the spring constant k.',
    '## Springs, stored energy and Hooke\'s law');
}
