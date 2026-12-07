import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-momentum-and-newtons-laws-of-motion');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  const O = [140, 470], A = [620, 190];
  b += `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.ink}"/></marker></defs>`;
  b += ax(O[0], O[1], 680, 330, 't / s', 'p / kg m s^{−1}', { dy: 62 }).replace('p / kg m s^{−1}', 'p / kg m s⁻¹');
  b += line(O[0], O[1], A[0], A[1], C.rust, 5);
  b += dash(O[0], A[1], A[0], A[1], C.muted, 2) + dash(A[0], A[1], A[0], O[1], C.muted, 2);
  b += t(126, A[1] + 6, '12', { size: 17, weight: 700, anchor: 'end' }) + t(A[0], O[1] + 28, '4.0', { size: 17, weight: 700, anchor: 'middle' });
  b += t(390, 430, 'gradient = resultant force', { size: 17, weight: 700, anchor: 'middle' }) + t(390, 456, '= 12 ÷ 4.0 = 3.0 N', { size: 17, weight: 700, anchor: 'middle' });
  add('01-momentum-time-gradient-is-force',
    svg(900, 580, 'Momentum-time graph', b),
    'A graph of momentum against time. A straight line rises from zero to 12 kilogram metres per second at 4.0 seconds. The gradient, 12 divided by 4.0, equals 3.0 newtons, the resultant force.',
    'The gradient of a momentum–time graph is the resultant force: p rising steadily from 0 to 12 kg m s⁻¹ in 4.0 s means F = 3.0 N.',
    '## Linear momentum and force as rate of change of momentum');
}
