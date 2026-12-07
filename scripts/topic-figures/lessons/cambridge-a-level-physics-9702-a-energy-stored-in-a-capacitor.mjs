import { C, svg, panel, t, rt, poly, dash, dot, make, ax, shade, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-energy-stored-in-a-capacitor');
export { slug, figures };
{
  const ox = 120, oy = 470, W = 330, H = 240;
  let b = panel(30, 110, 500, 450);
  b += t(280, 148, 'V against Q for a capacitor', { size: 19, weight: 700, anchor: 'middle' });
  b += ax(ox, oy, 400, 310, 'charge', 'p.d.');
  b += shade([[ox, oy], [ox + W, oy - H], [ox + W, oy]], C.tealDark, 0.3);
  // thin strip of width dQ at Q ~ 0.55 W
  const sx = ox + 0.55 * W, sh = 0.55 * H;
  b += shade([[sx, oy], [sx, oy - sh], [sx + 16, oy - sh - 16 * H / W], [sx + 16, oy]], C.mustard, 0.85);
  b += poly([[ox, oy], [ox + W, oy - H]], C.rust, 4.5);
  b += dash(ox + W, oy, ox + W, oy - H, C.muted, 2) + dash(ox, oy - H, ox + W, oy - H, C.muted, 2) + dot(ox + W, oy - H, C.mustard, 8);
  b += t(ox + W, oy + 28, 'Q', { size: 19, weight: 700, anchor: 'middle' }) + t(ox - 12, oy - H + 7, 'V', { size: 19, weight: 700, anchor: 'end' });
  b += t(ox + 40, oy - 200, 'gradient = 1/C', { size: 18, weight: 700, fill: C.rust });
  b += t(ox + 318, oy - 78, 'area = ½QV', { size: 19, weight: 700, anchor: 'end' });
  b += t(sx + 28, oy - 40, 'thin strip:', { size: 16, weight: 700 }) + t(sx + 28, oy - 20, 'ΔW = VΔQ', { size: 16, weight: 700 });
  b += panel(560, 150, 310, 370);
  b += t(715, 188, 'Energy stored', { size: 20, weight: 700, anchor: 'middle' });
  b += rt(715, 236, 'W = ½QV', { size: 20, weight: 700, anchor: 'middle' });
  b += rt(715, 270, '= ½CV^{2}', { size: 20, weight: 700, anchor: 'middle' });
  b += rt(715, 304, '= Q^{2}/(2C)', { size: 20, weight: 700, anchor: 'middle' });
  b += t(715, 352, 'The charge is moved across a p.d.', { size: 16, anchor: 'middle' }) + t(715, 374, 'rising steadily from 0 to V, so the', { size: 16, anchor: 'middle' }) + t(715, 396, 'average p.d. is V/2.', { size: 16, anchor: 'middle' });
  b += t(715, 444, 'Work done by the supply: QV', { size: 16, weight: 700, anchor: 'middle' }) + t(715, 468, '(half stored, half dissipated)', { size: 16, anchor: 'middle' });
  add('01-v-q-graph-area',
    svg(900, 590, 'Energy stored: area under the V–Q graph', b),
    'Graph of potential difference V against charge Q for a capacitor: a straight line through the origin with gradient 1 over C. A thin strip of width delta Q and height V has area delta W equals V delta Q. The triangle under the line up to charge Q and p.d. V is shaded and has area one half Q V, the energy stored. Side panel: W equals one half QV, equals one half C V squared, equals Q squared over 2C; the supply does work QV, half stored and half dissipated.',
    'The energy stored is the area under the V–Q graph: a triangle of area ½QV, built up from thin strips ΔW = VΔQ.',
    '## Why the energy is the area under the graph');
}
