import { C, svg, panel, t, dash, dot, poly, rt, baseAxes, shade, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-capacitors');
export { slug, figures };

{
  const ox = 130, oy = 410, W = 330, H = 215;
  let b = panel(30, 100, 840, 450);
  b += baseAxes(ox, oy, 420, 280, 'V', 'Q');
  b += shade([[ox, oy], [ox + W, oy - H], [ox + W, oy]], C.tealDark, 0.35);
  b += poly([[ox, oy], [ox + W, oy - H]], C.rust, 4.5);
  b += dash(ox + W, oy, ox + W, oy - H, C.muted, 2) + dash(ox, oy - H, ox + W, oy - H, C.muted, 2);
  b += dot(ox + W, oy - H, C.mustard, 8);
  b += t(ox + W, oy + 26, 'V', { size: 20, weight: 700, anchor: 'middle' }) + t(ox - 12, oy - H + 7, 'Q', { size: 20, weight: 700, anchor: 'end' });
  b += t(ox + 20, oy - 262, 'straight line through the origin:', { size: 17, fill: C.muted }) + t(ox + 20, oy - 240, 'gradient = C', { size: 17, weight: 700, fill: C.rust });
  b += t(ox + 235, oy - 36, 'area = ½QV', { size: 19, weight: 700, anchor: 'middle' });
  b += panel(590, 130, 255, 390);
  b += t(717, 170, 'Energy stored', { size: 20, weight: 700, anchor: 'middle' });
  b += rt(717, 214, 'E = ½QV', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(717, 246, '= ½CV^{2}', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(717, 278, '= ½Q^{2}/C', { size: 19, weight: 700, anchor: 'middle' });
  b += t(717, 330, 'The supply does work QV:', { size: 16, anchor: 'middle' });
  b += t(717, 354, 'half is stored, the rest is', { size: 16, anchor: 'middle' });
  b += t(717, 378, 'dissipated in the circuit', { size: 16, anchor: 'middle' });
  b += t(717, 402, 'resistance during charging.', { size: 16, anchor: 'middle' });
  b += t(717, 460, 'Q is the charge on', { size: 16, fill: C.muted, anchor: 'middle' }) + t(717, 482, 'one plate.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-q-v-graph-energy',
    svg(900, 580, 'Capacitor: Q–V graph and stored energy', b),
    'Graph of charge Q against potential difference V for a capacitor: a straight line through the origin with gradient C. The triangle under the line, up to a point with charge Q and p.d. V, is shaded and has area one half QV, the energy stored. Side panel: E equals one half QV, equals one half C V squared, equals one half Q squared over C. The supply does work QV; half is stored and the rest is dissipated in the circuit resistance during charging.',
    'The Q–V graph of a capacitor is a straight line with gradient C, and the stored energy is the area of the triangle under it, ½QV.',
    '## Energy stored: the area under the Q–V graph');
}
