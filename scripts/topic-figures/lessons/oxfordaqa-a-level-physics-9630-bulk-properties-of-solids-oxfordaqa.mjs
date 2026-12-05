import { C, svg, panel, t, line, dash, dot, poly, dim, rt, baseAxes, shade, rect, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-bulk-properties-of-solids-oxfordaqa');
export { slug, figures };

{
  const ox = 110, oy = 390;
  const g = 170 / 160; // gradient of the straight part (px per px)
  const P = [160, 170], X = [350, 250];
  const ext = X[0] - X[1] / g; // where the parallel unloading line meets the extension axis
  const loadPts = [[0, 0], [160, 170], [190, 192], [225, 213], [265, 231], [310, 244], [350, 250]];
  const px = (p) => [ox + p[0], oy - p[1]];
  let b = panel(30, 100, 840, 540);
  b += baseAxes(ox, oy, 480, 250, 'extension ΔL', 'force F');
  b += shade([...loadPts.map(px), [ox + ext, oy]], C.rust, 0.35);
  b += shade([[ox + ext, oy], px(X), [ox + X[0], oy]], C.tealDark, 0.35);
  b += poly(loadPts.map(px), C.rust, 4.5);
  b += poly([px(X), [ox + ext, oy]], C.tealDark, 4.5);
  b += dot(ox + P[0], oy - P[1], C.mustard, 8) + dot(ox + X[0], oy - X[1], C.mustard, 8);
  b += t(ox + P[0] - 20, oy - P[1] - 40, 'limit of', { size: 17, weight: 700, anchor: 'end' }) + t(ox + P[0] - 20, oy - P[1] - 18, 'proportionality', { size: 17, weight: 700, anchor: 'end' });
  b += t(ox + X[0] + 16, oy - X[1] + 6, 'loading ends here', { size: 17, weight: 700 });
  b += dim(ox, oy + 52, ox + ext, oy + 52, '', { color: C.ink });
  b += line(ox, oy + 40, ox, oy + 64, C.ink, 2) + line(ox + ext, oy + 40, ox + ext, oy + 64, C.ink, 2);
  b += t(ox + ext / 2, oy + 90, 'permanent extension', { size: 17, weight: 700, anchor: 'middle' });
  b += t(ox + 8, oy - 125, 'gradient = k', { size: 16, weight: 700, fill: C.rust });
  b += t(620, 170, 'The unloading line is parallel', { size: 17, fill: C.muted }) + t(620, 194, 'to the straight part and ends', { size: 17, fill: C.muted }) + t(620, 218, 'at ΔL > 0: plastic behaviour.', { size: 17, fill: C.muted });
  b += rect(60, 520, 22, 22, C.tealDark, C.ink, 1.5) + t(94, 538, 'Area under the unloading line = elastic strain energy recovered', { size: 17, weight: 700 });
  b += rect(60, 566, 22, 22, C.rust, C.ink, 1.5) + t(94, 584, 'Area between the loading and unloading lines = energy to deform', { size: 17, weight: 700 });
  b += t(94, 608, 'permanently (ends as internal energy)', { size: 17, weight: 700 });
  add('01-force-extension-loading-unloading',
    svg(900, 670, 'Force–extension graph: loading and unloading', b),
    'Force against extension graph. Loading follows a straight line through the origin up to the limit of proportionality, with gradient k, then curves to the end of loading. The unloading line is parallel to the straight part and meets the extension axis at a positive permanent extension. The area under the unloading line is the elastic strain energy recovered; the area between the loading and unloading lines is the energy to deform the sample permanently.',
    'Plastic behaviour on a force–extension graph: the unloading line is parallel to the initial straight line, and the areas show recovered elastic energy and energy used to deform the sample permanently.',
    '## Plastic behaviour, fracture and brittleness');
}
