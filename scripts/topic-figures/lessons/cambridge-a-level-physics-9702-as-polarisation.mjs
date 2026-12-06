import { C, svg, panel, t, rt, ray, dash, dot, line, make, ax, P, fcurve, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-polarisation');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  const O = [140, 450], sx = 6.4, sy = 280;
  const m = P(O[0], O[1], sx, sy);
  b += `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.ink}"/></marker></defs>`;
  b += ax(O[0], O[1], 680, 305, 'θ / °', 'I / I₀', { dy: 62 });
  b += fcurve((x) => Math.cos(x * Math.PI / 180) ** 2, 0, 90, m, C.rust, 5, 120);
  for (const [d, v] of [[0, '1'], [30, '0.75'], [45, '0.50'], [60, '0.25'], [90, '0']]) {
    const [x, y] = m(d, Math.cos(d * Math.PI / 180) ** 2);
    b += dash(x, y, x, O[1], C.muted, 2) + dot(x, y, C.mustard, 8) + t(x, O[1] + 28, String(d), { size: 16, weight: 700, anchor: 'middle' });
    b += tag(x + (d === 0 ? 42 : 36), y - 12, v, { size: 16 });
  }
  b += t(720, 220, 'I = I₀ cos²θ', { size: 20, weight: 700, anchor: 'middle' });
  add('01-malus-cos-squared-graph',
    svg(900, 580, 'Malus law graph', b),
    'A graph of I divided by I zero against angle theta from 0 to 90 degrees. The curve falls from 1 at 0 degrees through 0.75 at 30, 0.50 at 45 and 0.25 at 60 to zero at 90 degrees.',
    'Malus’s law: I = I₀ cos²θ. The transmitted fraction falls from 1 at 0° through 0.75, 0.50 and 0.25 at 30°, 45° and 60° to zero at 90°.',
    '## The shape of the I–θ graph');
}
