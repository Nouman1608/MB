import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, tag, rect, shade } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-the-first-law-of-thermodynamics');
export { slug, figures };
{
  let b = panel(30, 100, 430, 470) + panel(480, 100, 390, 470);
  b += t(245, 138, 'Work at constant pressure', { size: 19, weight: 700, anchor: 'middle' });
  const ox = 90, oy = 440;
  b += ax(ox, oy, 340, 290, 'V', 'p', { dy: 56 });
  const xa = 170, xb = 330, yp = 250;
  b += `<rect x="${xa}" y="${yp}" width="${xb - xa}" height="${oy - yp}" fill="${C.mustard}" fill-opacity="0.45" stroke="none"/>`;
  b += poly([[xa, yp], [xb, yp]], C.rust, 4.5) + dash(xa, yp, xa, oy, C.muted, 2) + dash(xb, yp, xb, oy, C.muted, 2);
  b += rt(xa, oy + 26, 'V_{1}', { size: 17, weight: 700, anchor: 'middle' }) + rt(xb, oy + 26, 'V_{2}', { size: 17, weight: 700, anchor: 'middle' });
  b += t(ox + 12, yp - 10, 'constant p', { size: 16, weight: 700, fill: C.rust });
  b += t((xa + xb) / 2, (yp + oy) / 2 + 6, 'area = pΔV', { size: 18, weight: 700, anchor: 'middle' });
  b += t(245, 548, 'work done by the gas as it expands', { size: 15, fill: C.muted, anchor: 'middle' });
  // right: energy balance
  b += t(675, 138, 'The first law: ΔU = q + W', { size: 19, weight: 700, anchor: 'middle' });
  b += rect(595, 250, 160, 120, '#dce9e7', C.tealDark, 3.5) + t(675, 318, 'system', { size: 20, weight: 700, anchor: 'middle' });
  b += ray(675, 190, 675, 244, C.rust, 4.5) + t(675, 180, 'q: heating of the system', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' });
  b += ray(515, 310, 589, 310, C.blue, 4.5) + t(560, 290, 'W', { size: 20, weight: 700, fill: C.blue, anchor: 'middle' });
  b += t(675, 410, 'ΔU: increase in internal energy', { size: 15, weight: 700, anchor: 'middle' });
  b += t(675, 450, 'q is positive when the system is heated', { size: 14.5, anchor: 'middle' });
  b += t(675, 474, 'W is positive when the gas is compressed', { size: 14.5, anchor: 'middle' });
  b += t(675, 498, 'W is negative when the gas expands', { size: 14.5, anchor: 'middle' });
  b += t(675, 548, 'W is the work done on the system', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-pv-work-and-energy-balance',
    svg(900, 600, 'Work done and the first law', b),
    'Left: p against V graph with a horizontal line at constant pressure between V1 and V2 and the rectangle beneath it shaded, labelled area equals p delta V, the work done by the gas as it expands. Right: a box labelled system with an arrow q for heating of the system pointing down into it and an arrow W for work done on the system pointing in from the left, with delta U equal to q plus W.',
    'At constant pressure the work done by the gas is pΔV, the area under the line on a p–V graph. The first law is ΔU = q + W, where W is the work done on the system.',
    '## Where W = pΔV comes from');
}
