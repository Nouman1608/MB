import { C, svg, panel, t, line, dash, dot, poly, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-gravitational-fields');
export { slug, figures };

// 01 g-r and V-r graphs outside a planet
{
  const R = 60, H = 200;
  let s = panel(30, 110, 410, 380) + panel(460, 110, 410, 380);
  // left: g against r
  {
    const ox = 100, oy = 430;
    s += t(235, 145, 'g against r (r ≥ R)', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 320, 270, 'r', 'g');
    const f = (r) => H * (R / r) ** 2;
    const pts = [];
    for (let r = R; r <= 300; r += 4) pts.push([ox + r, oy - f(r)]);
    s += poly([[ox + R, oy], ...pts, [ox + 300, oy]], C.tealLight, 0.1, C.tealLight);
    s += poly(pts, C.rust, 4.5);
    s += dash(ox + R, oy, ox + R, oy - H, C.muted, 2) + dash(ox + 2 * R, oy, ox + 2 * R, oy - f(2 * R), C.muted, 2);
    s += dot(ox + R, oy - H, C.mustard, 8) + dot(ox + 2 * R, oy - f(2 * R), C.mustard, 8);
    s += t(ox + R, oy + 28, 'R', { size: 17, weight: 700, anchor: 'middle' }) + t(ox + 2 * R, oy + 28, '2R', { size: 17, weight: 700, anchor: 'middle' });
    s += t(ox + R + 14, oy - H - 12, 'surface value', { size: 16, weight: 700, fill: C.rust });
    s += t(ox + 2 * R + 14, oy - f(2 * R) - 40, 'a quarter at 2R', { size: 16, weight: 700, fill: C.rust });
    s += t(ox + 200, oy - 200, 'area under', { size: 17, weight: 700, fill: C.tealDark }) + t(ox + 200, oy - 180, 'curve = ΔV', { size: 17, weight: 700, fill: C.tealDark });
  }
  // right: V against r
  {
    const ox = 540, oy0 = 215; // V = 0 line at oy0
    s += t(665, 145, 'V against r (r ≥ R)', { size: 20, weight: 700, anchor: 'middle' });
    s += line(ox, oy0, ox + 320, oy0, C.ink, 3) + `<polygon points="${ox + 324},${oy0} ${ox + 306},${oy0 - 8} ${ox + 306},${oy0 + 8}" fill="${C.ink}"/>`;
    s += line(ox, 465, ox, 175, C.ink, 3) + `<polygon points="${ox},${165} ${ox - 8},${183} ${ox + 8},${183}" fill="${C.ink}"/>`;
    s += t(ox + 316, oy0 - 14, 'r', { size: 18, weight: 700, anchor: 'end' }) + t(ox - 14, 162, 'V', { size: 18, weight: 700 });
    s += t(ox - 8, oy0 + 6, '0', { size: 17, weight: 700, anchor: 'end' });
    const f = (r) => oy0 + H * (R / r);
    const pts = [];
    for (let r = R; r <= 300; r += 4) pts.push([ox + r, f(r)]);
    s += poly(pts, C.rust, 4.5);
    s += dash(ox + R, oy0, ox + R, f(R), C.muted, 2) + dash(ox + 2 * R, oy0, ox + 2 * R, f(2 * R), C.muted, 2);
    s += t(ox + R, oy0 - 12, 'R', { size: 17, weight: 700, anchor: 'middle' }) + t(ox + 2 * R, oy0 - 12, '2R', { size: 17, weight: 700, anchor: 'middle' });
    s += dot(ox + 2 * R, f(2 * R), C.mustard, 8);
    // tangent at 2R: slope (px/px) = -H*R/r^2
    const sl = -(H * R) / (2 * R) ** 2, xa = ox + 2 * R - 55, xb = ox + 2 * R + 60;
    s += line(xa, f(2 * R) + sl * (xa - (ox + 2 * R)), xb, f(2 * R) + sl * (xb - (ox + 2 * R)), C.tealDark, 3);
    s += t(ox + 150, 372, 'gradient = −g', { size: 17, weight: 700, fill: C.tealDark });
    s += t(ox + 150, 405, 'negative everywhere,', { size: 16, fill: C.muted }) + t(ox + 150, 425, 'rising towards 0', { size: 16, fill: C.muted });
  }
  s += box(30, 505, 840, 60, ['g falls as 1/r² from its surface value; V = −GM/r is negative and rises towards 0.'], { size: 17 });
  add('01-g-and-v-graphs',
    svg(900, 585, 'Gravitational field and potential graphs', s),
    'Left: graph of field strength g against distance r from the centre for r at least R. g falls as 1/r² from its surface value and is a quarter of it at 2R; the area under the curve is the potential difference ΔV. Right: graph of potential V against r. V is negative everywhere and rises towards zero as −1/r; the gradient at any point equals minus g.',
    'Outside a planet, g falls as 1/r² and V = −GM/r is negative, rising towards zero; the area under the g–r graph gives ΔV and the gradient of the V–r graph gives −g.',
    '## Potential and its graphs');
}
