import { C, svg, panel, t, line, dash, dot, poly, rect, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-discrete-semiconductor-devices');
export { slug, figures };

// 01 MOSFET transfer characteristic
{
  const ox = 130, oy = 440, vth = 270;
  let s = panel(30, 110, 840, 410);
  s += baseAxes(ox, oy, 680, 300, 'V<tspan baseline-shift="sub" font-size="0.7em">GS</tspan>', 'I<tspan baseline-shift="sub" font-size="0.7em">D</tspan>');
  s += rect(ox, oy - 8, vth, 8, C.sand, C.sand, 1);
  const pts = [[ox, oy], [ox + vth, oy]];
  for (let x = 0; x <= 400; x += 10) pts.push([ox + vth + x, oy - 0.0013 * x * x]);
  s += poly(pts, C.rust, 5);
  s += dash(ox + vth, oy, ox + vth, oy - 290, C.muted, 2);
  s += line(ox + vth, oy, ox + vth, oy + 8, C.ink, 2.5) + t(ox + vth, oy + 30, 'V<tspan baseline-shift="sub" font-size="0.7em">th</tspan>', { size: 18, weight: 700, anchor: 'middle' });
  s += t(ox + vth / 2, oy - 42, 'off: no channel', { size: 17, weight: 700, anchor: 'middle', fill: C.olive });
  s += t(ox + vth / 2, oy - 22, 'V<tspan baseline-shift="sub" font-size="0.7em">GS</tspan> &lt; V<tspan baseline-shift="sub" font-size="0.7em">th</tspan>', { size: 16, anchor: 'middle', fill: C.olive });
  s += t(ox + vth + 20, 190, 'on: a channel forms', { size: 17, weight: 700, fill: C.tealDark });
  s += t(ox + vth + 20, 214, 'I<tspan baseline-shift="sub" font-size="0.7em">D</tspan> rises with V<tspan baseline-shift="sub" font-size="0.7em">GS</tspan>', { size: 16, fill: C.tealDark });
  s += box(30, 535, 840, 90, ['N-channel enhancement MOSFET: the channel forms only when V<tspan baseline-shift="sub" font-size="0.7em">GS</tspan> &gt; V<tspan baseline-shift="sub" font-size="0.7em">th</tspan>.', 'The gate is insulated, so almost no gate current flows: very high input resistance, voltage-controlled.'], { size: 17, weight: 600, lh: 30 });
  add('01-mosfet-characteristic',
    svg(900, 650, 'MOSFET: drain current against gate voltage', s),
    'Graph of drain current I_D against gate-source voltage V_GS for an N-channel enhancement MOSFET. I_D is zero while V_GS is below the threshold voltage V_th because there is no channel. Above V_th a channel forms and I_D rises with V_GS.',
    'A MOSFET is off while V_GS is below the threshold voltage V_th; above it a channel forms and the drain current rises with V_GS.',
    '## 3.13.1.1 The MOSFET');
}
