import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, rect, ax, shade } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-electric-current');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  const O = [150, 450], I0 = [150, 190], T = [710, 450];
  b += `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.ink}"/></marker></defs>`;
  b += shade([O, I0, T], C.teal, 0.7);
  b += ax(O[0], O[1], 680, 320, 't / s', 'I / mA', { dy: 62 });
  b += line(I0[0], I0[1], T[0], T[1], C.rust, 5);
  b += dash(I0[0], I0[1], T[0], I0[1], C.muted, 2) + dash(T[0], I0[1], T[0], T[1], C.muted, 2);
  b += t(136, I0[1] + 6, '40', { size: 17, weight: 700, anchor: 'end' }) + t(T[0], O[1] + 28, '8.0', { size: 17, weight: 700, anchor: 'middle' });
  b += t(330, 395, 'Q = area under the graph', { size: 17, weight: 700, anchor: 'middle' });
  b += t(330, 422, '= ½ × 0.040 A × 8.0 s = 0.16 C', { size: 17, weight: 700, anchor: 'middle' });
  b += t(420, 235, 'current falls steadily', { size: 16, weight: 700, fill: C.rust }) + t(420, 257, 'from 40 mA to zero', { size: 16, weight: 700, fill: C.rust });
  add('01-charge-from-it-graph',
    svg(900, 580, 'Charge as the area under an I-t graph', b),
    'A graph of current in milliamperes against time in seconds. A straight line falls from 40 mA at time zero to zero at 8.0 s. The triangle under the line is shaded and labelled as the charge, 0.16 coulombs.',
    'For a current that falls steadily from 40 mA to zero in 8.0 s, the charge is the area of the triangle: ½ × 0.040 × 8.0 = 0.16 C.',
    '## Worked example 1: charge from an I–t graph');
}
