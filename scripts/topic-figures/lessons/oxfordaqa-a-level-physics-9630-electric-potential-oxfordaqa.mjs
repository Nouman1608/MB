import { C, svg, panel, t, line, dash, poly, baseAxes, shade, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-electric-potential-oxfordaqa');
export { slug, figures };

{
  const pw = 270, ph = 430, top = 110;
  let b = '';
  const base = (px, title, yl) => {
    const ox = px + 50, oy = top + 290;
    return { s: panel(px, top, pw, ph) + t(px + pw / 2, top + 32, title, { size: 18, weight: 700, anchor: 'middle' }) + baseAxes(ox, oy, 190, 210, 'r', yl), ox, oy };
  };
  const X = (ox, r) => ox + r * 50; // r in 0.6..3.6 mapped to px
  const mk = (f, ox, oy, sy, r0 = 0.7, r1 = 3.6) => { const a = []; for (let i = 0; i <= 60; i++) { const r = r0 + ((r1 - r0) * i) / 60; a.push([X(ox, r), oy - f(r) * sy]); } return a; };
  // V against r
  { const { s, ox, oy } = base(30, 'V against r', 'V');
    b += s + poly(mk((r) => 1 / r, ox, oy, 110), C.rust, 4.5);
    b += t(ox + 85, oy - 165, 'V ∝ 1/r', { size: 17, weight: 700, fill: C.rust });
    // tangent at r=1.5: slope dV/dr = -1/r^2 * sy / 50 per px
    const r = 1.5, y = 1 / r, sl = (1 / (r * r)) * 110 / 50;
    const px0 = X(ox, r), py0 = oy - y * 110;
    b += line(px0 - 30, py0 + sl * -30, px0 + 45, py0 + sl * 45, C.tealDark, 3);
    b += t(ox + 95, oy - 125, 'tangent gradient', { size: 15, weight: 700, fill: C.tealDark }) + t(ox + 95, oy - 105, 'gives E', { size: 15, weight: 700, fill: C.tealDark });
    b += t(60 + 135, top + ph - 33, 'Positive, falling to zero', { size: 15, anchor: 'middle', fill: C.muted });
  }
  // E against r
  { const { s, ox, oy } = base(315, 'E against r', 'E');
    b += s;
    const r1 = 1.3, r2 = 2.6;
    const area = mk((r) => 1 / (r * r), ox, oy, 150, r1, r2);
    b += shade([[X(ox, r1), oy], ...area, [X(ox, r2), oy]], C.tealDark, 0.35);
    b += poly(mk((r) => 1 / (r * r), ox, oy, 150, 1.0), C.rust, 4.5);
    b += t(ox + 90, oy - 150, 'E ∝ 1/r²', { size: 17, weight: 700, fill: C.rust });
    b += t(X(ox, 1.8) , oy - 16, 'area', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark });
    b += t(345 + 135, top + ph - 55, 'Falls faster than V.', { size: 15, anchor: 'middle', fill: C.muted }) + t(345 + 135, top + ph - 33, 'Area between radii gives ΔV', { size: 15, anchor: 'middle', fill: C.muted });
  }
  // V x r against r
  { const { s, ox, oy } = base(600, 'V × r against r', 'V × r');
    b += s + poly(mk(() => 1, ox, oy, 120), C.rust, 4.5);
    b += rt(ox + 100, oy - 142, 'constant = Q/(4πε_{0})', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
    b += t(630 + 135 - 30, top + ph - 55, 'Horizontal line: a test', { size: 15, anchor: 'middle', fill: C.muted }) + t(630 + 105, top + ph - 33, 'of V ∝ 1/r', { size: 15, anchor: 'middle', fill: C.muted });
  }
  b += t(450, 590, 'Positive point charge. For a negative charge, V is negative and rises towards zero.', { size: 17, anchor: 'middle', fill: C.muted });
  add('01-potential-field-graphs',
    svg(900, 620, 'Graph shapes for a positive point charge', b),
    'Three graphs for a positive point charge. V against r is a positive 1 over r curve falling to zero; the gradient of a tangent gives E. E against r is a 1 over r squared curve that falls faster, and the area under it between two radii gives the potential difference. V times r against r is a horizontal line equal to Q over 4 pi epsilon-zero. For a negative charge V is negative and rises towards zero.',
    'For a positive point charge V falls as 1/r, E falls as 1/r² and V × r is constant.',
    '## Several charges: add potentials as numbers');
}
