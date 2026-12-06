import { C, svg, panel, t, rt, ray, dash, dot, line, make, P, fcurve, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-stationary-waves');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  b += t(450, 138, 'Stationary wave: nodes and antinodes', { size: 19, weight: 700, anchor: 'middle' });
  const x0 = 130, hl = 200, yc = 290, A = 95;
  const m = P(x0, yc, 1, A);
  const env = (x) => Math.sin(Math.PI * x / hl);
  b += fcurve((x) => env(x), 0, 3 * hl, m, C.rust, 5, 240) + fcurve((x) => -env(x), 0, 3 * hl, m, C.rust, 5, 240);
  b += line(x0 - 20, yc, x0 + 3 * hl + 20, yc, C.ink, 2);
  for (let k = 0; k <= 3; k++) b += dot(x0 + k * hl, yc, C.ink, 7) + t(x0 + k * hl, yc + 34, 'N', { size: 18, weight: 700, anchor: 'middle' });
  for (let k = 0; k < 3; k++) b += t(x0 + k * hl + hl / 2, yc - A - 14, 'A', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  const d1 = 400, d2 = 450;
  b += ray(x0 + 2, d1, x0 + hl - 2, d1, C.ink, 2.5) + ray(x0 + hl - 2, d1, x0 + 2, d1, C.ink, 2.5) + t(x0 + hl / 2, d1 + 26, 'node to node = λ/2', { size: 16, weight: 700, anchor: 'middle' });
  b += ray(x0 + 2 * hl + 2, d1, x0 + 2.5 * hl - 2, d1, C.ink, 2.5) + ray(x0 + 2.5 * hl - 2, d1, x0 + 2 * hl + 2, d1, C.ink, 2.5) + t(x0 + 2.25 * hl, d1 + 26, 'node to antinode = λ/4', { size: 16, weight: 700, anchor: 'middle' });
  b += t(130, 500, 'N = node (zero displacement at all times)    A = antinode (maximum amplitude)', { size: 15, fill: C.muted });
  add('01-nodes-antinodes-spacing',
    svg(900, 580, 'Stationary wave', b),
    'A stretched string showing a stationary wave with three loops. Nodes N lie on the axis at equal spacing, with antinodes A halfway between them. Dimension lines show node to node is half a wavelength and node to antinode is a quarter of a wavelength.',
    'In a stationary wave the distance between neighbouring nodes (or antinodes) is λ/2 and from a node to the next antinode is λ/4.',
    '## Amplitude and phase in a stationary wave');
}
