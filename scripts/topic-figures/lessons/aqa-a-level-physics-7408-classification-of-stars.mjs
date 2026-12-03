import { C, svg, panel, t, line, dash, dot, rect, ray, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-classification-of-stars');
export { slug, figures };

// 01 Hertzsprung-Russell diagram
{
  const ox = 120, oy = 440, y = (M) => 160 + (M + 10) * 10;
  const cls = ['O', 'B', 'A', 'F', 'G', 'K', 'M'], cx = (i) => 190 + i * 100;
  let s = panel(30, 110, 840, 440);
  s += baseAxes(ox, oy, 700, 300, '', 'absolute magnitude M');
  for (const m of [-10, -5, 0, 5, 10, 15]) s += line(ox - 6, y(m), ox, y(m), C.ink, 2.5) + t(ox - 12, y(m) + 6, (m > 0 ? '+' : m < 0 ? '−' : '') + Math.abs(m), { size: 16, weight: 700, anchor: 'end' });
  cls.forEach((c, i) => { s += t(cx(i), oy + 26, c, { size: 20, weight: 700, anchor: 'middle' }); });
  s += t(ox + 350, oy + 58, 'temperature decreases from left to right: spectral class O to M', { size: 17, weight: 700, anchor: 'middle', fill: C.muted });
  // regions
  const ell = (x, yy, rx, ry, fill) => `<ellipse cx="${x}" cy="${yy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${C.ink}" stroke-width="2.5" opacity="0.9"/>`;
  s += ell(690, y(-1), 70, 28, C.sand) + ell(700, y(-7), 90, 12, C.sand) + ell(260, y(11), 70, 18, C.tealLight);
  // main sequence
  s += `<path d="M180,${y(-7)} Q380,${y(-1)} ${cx(4)},${y(5)} T${cx(6) + 10},${y(13)}" fill="none" stroke="${C.rust}" stroke-width="12" stroke-linecap="round" opacity="0.75"/>`;
  s += dot(cx(4), y(5), C.mustard, 11);
  s += line(cx(4) - 8, y(5) + 9, cx(4) - 22, y(5) + 26, C.ink, 2) + t(cx(4) - 26, y(5) + 38, 'Sun: G, M ≈ +5', { size: 17, weight: 700, anchor: 'end' });
  s += t(300, y(-3) - 32, 'main sequence', { size: 18, weight: 700, fill: C.rust });
  s += t(690, y(-1) + 5, 'giants', { size: 17, weight: 700, anchor: 'middle' });
  s += t(700, y(-7) + 5, 'supergiants', { size: 16, weight: 700, anchor: 'middle' });
  s += t(260, y(11) + 5, 'white dwarfs', { size: 16, weight: 700, anchor: 'middle' });
  s += box(30, 565, 840, 70, ['Sun-like star: main sequence, then red giant (up and right), then white dwarf (left and down).', 'Giants are cool, luminous and large; white dwarfs are hot, faint and small.'], { size: 16, weight: 600, lh: 28 });
  add('01-hr-diagram',
    svg(900, 660, 'The Hertzsprung–Russell diagram', s),
    'Hertzsprung–Russell diagram with absolute magnitude from −10 at the top to +15 at the bottom and spectral class O to M from left to right, so temperature falls to the right. The main sequence runs from top left to bottom right, with the Sun marked in class G at absolute magnitude about +5. Giants and supergiants sit at the top right and white dwarfs at the bottom left.',
    'On the HR diagram the main sequence runs from top left to bottom right, giants and supergiants lie at the top right, and white dwarfs at the bottom left.',
    '## The HR diagram');
}
