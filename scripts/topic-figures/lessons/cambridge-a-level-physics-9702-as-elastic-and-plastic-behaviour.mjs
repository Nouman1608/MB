import { C, svg, panel, t, rt, poly, ray, dot, dash, line, make, rect, ax, bez, shade } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-elastic-and-plastic-behaviour');
export { slug, figures };
{
  let b = panel(30, 100, 840, 490);
  const O = [120, 480], Pp = [250, 324], M = [500, 232];
  const curve = bez(Pp, [292, 272], [390, 240], M, 30);
  const Xp = M[0] - (O[1] - M[1]) / 1.2;
  b += `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.ink}"/></marker></defs>`;
  b += shade([O, Pp, ...curve, [Xp, O[1]]], C.rust, 0.35);
  b += shade([[Xp, O[1]], [M[0], O[1]], M], C.teal, 0.7);
  b += ax(O[0], O[1], 680, 340, 'extension x', 'force F', { dy: 84 });
  b += poly([O, Pp, ...curve], C.ink, 4.5);
  b += poly([M, [Xp, O[1]]], C.blue, 4.5);
  b += dot(Pp[0], Pp[1], C.mustard, 8) + dot(M[0], M[1], C.mustard, 8);
  b += t(134, 252, 'limit of', { size: 16, weight: 700 }) + t(134, 272, 'proportionality', { size: 16, weight: 700 }) + line(212, 278, 242, 314, C.ink, 2);
  b += t(M[0] + 16, M[1] - 12, 'load removed here', { size: 16, weight: 700 });
  b += t(M[0] + 20, M[1] + 100, 'unloading line', { size: 16, weight: 700, fill: C.blue }) + t(M[0] + 20, M[1] + 122, 'parallel to the', { size: 15, fill: C.blue, weight: 700 }) + t(M[0] + 20, M[1] + 142, 'straight section', { size: 15, fill: C.blue, weight: 700 });
  b += ray(O[0] + 4, O[1] + 24, Xp, O[1] + 24, C.ink, 2.5) + ray(Xp, O[1] + 24, O[0] + 4, O[1] + 24, C.ink, 2.5);
  b += t((O[0] + Xp) / 2, O[1] + 50, 'permanent extension', { size: 16, weight: 700, anchor: 'middle' });
  b += rect(190, 154, 16, 16, C.rust, C.rust, 1) + t(215, 168, 'energy dissipated (not recovered)', { size: 16 });
  b += rect(190, 184, 16, 16, C.teal, C.tealDark, 1) + t(215, 198, 'energy recovered = area under the unloading line', { size: 16 });
  add('01-loading-and-unloading-metal-wire',
    svg(900, 630, 'Loading and unloading a metal wire', b),
    'Force against extension. The loading line is straight up to the limit of proportionality, then bends over to a maximum. The unloading line from there is a straight line parallel to the first section and meets the extension axis at the permanent extension. The area under the unloading line is shaded as energy recovered and the area between the two lines as energy dissipated.',
    'Loading beyond the limit of proportionality: the unloading line runs parallel to the original straight section and meets the extension axis at the permanent extension; the area under it is the energy recovered, and the rest of the work done is dissipated.',
    '## Loading beyond the elastic limit: a worked example');
}
