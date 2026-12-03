import { C, svg, panel, t, tl, line, circ, ray, dim, dash, hatch, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-energy-transfers-conservation-and-dissipation');
export { slug, figures };

// 01 pendulum energy
{
  const px = 450, py = 160, L = 250, th = (45 * Math.PI) / 180;
  const pos = (a) => [px + L * Math.sin(a), py + L * Math.cos(a)];
  const [lx, ly] = pos(-th), [rx, ry] = pos(th), [bx, by] = pos(0);
  const dl = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
  let a = hatch(390, py, 510, false);
  a += dl(px, py, lx, ly) + dl(px, py, rx, ry) + line(px, py, bx, by, C.ink, 3);
  a += `<path d="M${lx},${ly} A${L},${L} 0 0 0 ${rx},${ry}" fill="none" stroke="${C.tealDark}" stroke-width="2" stroke-dasharray="3 6"/>`;
  a += circ(lx, ly, 18, C.mustard, C.ink, 3) + circ(rx, ry, 18, C.mustard, C.ink, 3) + circ(bx, by, 18, C.mustard, C.ink, 3);
  a += t(px, py - 26, 'pivot', { size: 16, anchor: 'middle', fill: C.muted });
  a += tl(lx - 28, ly - 6, ['Ek = 0', 'Ep maximum'], { size: 18, weight: 700, anchor: 'end', fill: C.rust }, 24);
  a += tl(rx + 28, ry - 6, ['Ek = 0', 'Ep maximum'], { size: 18, weight: 700, anchor: 'start', fill: C.rust }, 24);
  a += t(px, by + 50, 'Lowest point: Ek maximum, Ep minimum', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  a += dash(rx + 22, ry, 820, ry, C.muted, 2) + dash(bx + 24, by, 820, by, C.muted, 2) + dim(800, ry, 800, by, 'h', { lx: 818, ly: (ry + by) / 2 + 6, anchor: 'start' });
  add('01-pendulum-energy',
    svg(900, 640, 'Energy in a simple pendulum', panel(20, 110, 860, 400) + a +
      box(20, 525, 420, 90, ['Air resistance and friction at', 'the pivot dissipate energy,', 'so the amplitude decreases.'], { size: 17, lh: 24 }) +
      box(460, 525, 420, 90, ['With no dissipation:', 'Ep lost = Ek gained,', 'so v = √(2gh), independent of mass.'], { size: 17, lh: 24 })),
    'A simple pendulum swung to each side. At the highest points kinetic energy is zero and gravitational potential energy is a maximum; at the lowest point kinetic energy is a maximum and potential energy a minimum. The height h above the lowest point is marked.',
    'A pendulum swaps gravitational potential energy and kinetic energy; dissipation makes the swing die away.',
    '## The simple pendulum (P)');
}
