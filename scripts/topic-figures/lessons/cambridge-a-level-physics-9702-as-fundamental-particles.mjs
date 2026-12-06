import { C, svg, panel, t, rt, ray, dash, dot, line, make, rect, circ, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-fundamental-particles');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += rt(450, 138, 'β^{−} decay at the quark level', { size: 19, weight: 700, anchor: 'middle' });
  const q = (x, y, k, hi) => (hi ? circ(x, y, 31, 'none', C.mustard, 5) : '') + circ(x, y, 22, k === 'u' ? C.rust : C.blue, C.ink, 2.5) + t(x, y + 7, k, { size: 20, weight: 700, anchor: 'middle', fill: '#fff' });
  const blob = (cx, cy, q1, q2, q3) => circ(cx, cy, 78, '#f4f6f6', C.panelEdge, 3) + q(cx - 32, cy - 24, q1) + q(cx + 32, cy - 24, q2) + q(cx, cy + 32, q3, true);
  b += blob(170, 290, 'u', 'd', 'd') + blob(450, 290, 'u', 'd', 'u');
  b += t(170, 405, 'neutron (udd)', { size: 17, weight: 700, anchor: 'middle' }) + t(170, 430, 'charge 0', { size: 16, anchor: 'middle' });
  b += t(450, 405, 'proton (uud)', { size: 17, weight: 700, anchor: 'middle' }) + t(450, 430, 'charge +1', { size: 16, anchor: 'middle' });
  b += ray(270, 290, 345, 290, C.ink, 4.5);
  b += t(307, 270, 'd → u', { size: 18, weight: 700, anchor: 'middle', fill: C.mustard === '' ? C.ink : C.olive });
  b += t(545, 297, '+', { size: 28, weight: 700, anchor: 'middle' });
  b += circ(620, 290, 20, C.blue, C.ink, 2.5) + rt(620, 297, 'e^{−}', { size: 16, weight: 700, anchor: 'middle', fill: '#fff' }) + t(620, 340, 'electron', { size: 15, anchor: 'middle' });
  b += t(700, 297, '+', { size: 28, weight: 700, anchor: 'middle' });
  b += circ(780, 290, 20, '#fff', C.ink, 2.5) + rt(780, 297, 'ν̄', { size: 18, weight: 700, anchor: 'middle' }) + t(780, 340, 'electron antineutrino', { size: 15, anchor: 'middle' });
  b += rt(450, 490, 'charge check: −⅓ = +⅔ − 1 + 0', { size: 18, weight: 700, anchor: 'middle' });
  add('01-beta-minus-quark-level',
    svg(900, 560, 'Beta-minus decay at quark level', b),
    'A neutron containing up, down and down quarks changes into a proton containing up, down and up quarks, plus an electron and an electron antineutrino. A ring marks the quark that changes from down to up.',
    'In β⁻ decay a down quark in a neutron (udd) changes to an up quark, giving a proton (uud) and emitting an electron and an electron antineutrino; charge is conserved: −⅓ = +⅔ − 1 + 0.',
    '## β decay at the quark level');
}
