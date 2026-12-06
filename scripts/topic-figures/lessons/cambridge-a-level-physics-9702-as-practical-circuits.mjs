import { C, svg, panel, t, rt, ray, dash, dot, line, make, ax, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-practical-circuits');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  const O = [150, 450], sx = 375, sy = 190;
  const m = (i, v) => [O[0] + i * sx, O[1] - v * sy];
  b += `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.ink}"/></marker></defs>`;
  b += ax(O[0], O[1], 640, 305, 'I / A', 'V / V', { dy: 62 });
  const [x0, y0] = m(0, 1.5), [x1, y1] = m(1.5, 0);
  b += line(x0, y0, x1, y1, C.rust, 5);
  for (const [i, v] of [[0.3, 1.2], [0.75, 0.75]]) { const [x, y] = m(i, v); b += dash(x, y, x, O[1], C.muted, 2) + dash(x, y, O[0], y, C.muted, 2) + dot(x, y, C.mustard, 8); }
  b += t(136, y0 + 6, '1.50', { size: 16, weight: 700, anchor: 'end' }) + t(136, m(0, 1.2)[1] + 6, '1.20', { size: 16, weight: 700, anchor: 'end' }) + t(136, m(0, 0.75)[1] + 6, '0.75', { size: 16, weight: 700, anchor: 'end' });
  b += t(m(0.3, 0)[0], O[1] + 26, '0.30', { size: 16, weight: 700, anchor: 'middle' }) + t(m(0.75, 0)[0], O[1] + 26, '0.75', { size: 16, weight: 700, anchor: 'middle' });
  b += t(x0 + 24, y0 - 14, 'intercept = ε = 1.50 V', { size: 17, weight: 700 });
  b += t(560, 270, 'gradient = −r', { size: 17, weight: 700, fill: C.rust }) + t(560, 296, '= −(1.20 − 0.75) ÷ (0.75 − 0.30)', { size: 15 }) + t(560, 320, '= −1.0 Ω, so r = 1.0 Ω', { size: 17, weight: 700 });
  add('01-terminal-pd-against-current',
    svg(900, 580, 'Terminal p.d. against current', b),
    'A graph of terminal potential difference V against current I for a cell. A straight line starts at 1.50 volts on the V axis and falls through the points 0.30 A, 1.20 V and 0.75 A, 0.75 V. Its gradient is minus 1.0 ohm.',
    'V = ε − Ir: the line has intercept ε = 1.50 V and gradient −r; readings of 1.20 V at 0.30 A and 0.75 V at 0.75 A give r = 1.0 Ω.',
    '## Worked example 1: finding ε and r from two readings');
}
