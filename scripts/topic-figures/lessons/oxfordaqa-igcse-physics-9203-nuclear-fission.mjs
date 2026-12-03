import { C, svg, panel, t, tl, line, rect, circ, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-nuclear-fission');
export { slug, figures };

// 01 chain reactions: uncontrolled and controlled
{
  // left: 1, 2, 4, 8
  const xs = [75, 155, 235, 315];
  const ys = (n) => Array.from({ length: n }, (_, i) => (305 + (i - (n - 1) / 2) * (180 / n)));
  let a = t(235, 168, 'fissions in each generation', { size: 16, anchor: 'middle', fill: C.muted });
  const cols = [1, 2, 4, 8].map(ys);
  for (let g = 0; g < 3; g++) cols[g].forEach((y, i) => { [2 * i, 2 * i + 1].forEach((j) => { a += line(xs[g] + 12, y, xs[g + 1] - 10, cols[g + 1][j], C.rust, 2); }); });
  cols.forEach((c, g) => { c.forEach((y) => { a += circ(xs[g], y, g === 3 ? 9 : 12, C.cream, C.olive, 2.5); }); a += t(xs[g], 204, String([1, 2, 4, 8][g]), { size: 18, weight: 700, anchor: 'middle' }); });
  a += t(235, 425, '2 neutrons per fission: grows rapidly', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
  // right: 1,1,1,1 with a control rod
  const xr = [520, 600, 680, 760];
  let b = t(665, 168, 'fissions in each generation', { size: 16, anchor: 'middle', fill: C.muted });
  b += rect(490, 340, 310, 18, '#6b7280', C.ink, 2.5);
  xr.forEach((x, i) => {
    b += circ(x, 260, 12, C.cream, C.olive, 2.5) + t(x, 204, '1', { size: 18, weight: 700, anchor: 'middle' });
    if (i < 3) b += ray(x + 14, 260, xr[i + 1] - 16, 260, C.rust, 2.5);
    b += ray(x, 276, x, 334, C.muted, 2.5, '5 5');
  });
  b += t(665, 385, 'control rod absorbs the other neutrons', { size: 16, weight: 700, anchor: 'middle' });
  b += t(665, 425, 'only 1 neutron per fission causes another: steady', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark });
  add('01-chain-reaction',
    svg(900, 600, 'Chain reactions in fission', panel(30, 110, 410, 340) + t(235, 145, 'Uncontrolled', { size: 20, weight: 700, anchor: 'middle' }) + a + panel(460, 110, 410, 340) + t(665, 145, 'Controlled', { size: 20, weight: 700, anchor: 'middle' }) + b +
      box(30, 470, 840, 100, ['Each circle is a uranium-235 nucleus that splits and releases energy.', 'Control rods absorb neutrons so that, on average, only one neutron per fission', 'causes another fission and the reaction proceeds at a steady rate.'], { size: 17, lh: 28 })),
    'Left: an uncontrolled chain reaction in which each fission causes two more, giving 1, 2, 4 and 8 fissions in four generations and growing rapidly. Right: a controlled reaction in which one fission causes one more fission in each generation, because control rods absorb the other neutrons, so the energy output is steady.',
    'Control rods absorb neutrons so each fission causes, on average, only one more.',
    '## Chain reactions (statement d)');
}
