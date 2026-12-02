// Figure for Cambridge O Level Chemistry 5070, Separation and purification: simple distillation apparatus.
import { C, t, tc, rect, line, circ, arrow, path, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-separation-and-purification';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 470, '#ffffff', C.panelEdge, 2.5, 14));
  // flask on a burner
  const fx = 190, fy = 372;
  o.push(`<circle cx="${fx}" cy="${fy}" r="72" fill="#ffffff"/>`);
  o.push(`<path d="M${fx - 70},${fy + 12} A72,72 0 0 0 ${fx + 70},${fy + 12} Q${fx},${fy - 6} ${fx - 70},${fy + 12} Z" fill="#b9d3ea"/>`);
  o.push(path(`M${fx - 20},${fy - 70} L${fx - 20},${fy - 168} L${fx + 20},${fy - 168} L${fx + 20},${fy - 70} M${fx - 20},${fy - 70} A72,72 0 1 0 ${fx + 20},${fy - 70}`, { w: 4 }));
  // bubbles
  [[fx - 20, fy + 34], [fx + 18, fy + 48], [fx + 4, fy + 22]].forEach(([x, y]) => o.push(circ(x, y, 5, 'none', C.blue, 1.8)));
  o.push(path(`M${fx - 40},${fy + 76} L${fx - 44},${fy + 110} L${fx + 44},${fy + 110} L${fx + 40},${fy + 76}`, { w: 3 }));
  o.push(path(`M${fx - 14},${fy + 108} C${fx - 24},${fy + 90} ${fx - 4},${fy + 86} ${fx - 8},${fy + 70} C${fx + 6},${fy + 86} ${fx + 12},${fy + 96} ${fx + 14},${fy + 108}`, { fill: C.mustard, w: 2 }));
  // bung and thermometer with bulb at the side arm
  o.push(rect(fx - 24, fy - 174, 48, 16, '#c9a27a', C.ink, 2.5, 3));
  o.push(rect(fx - 4, fy - 214, 8, 90, '#ffffff', C.ink, 2.5, 3));
  o.push(circ(fx, fy - 126, 8, C.rust, C.ink, 2));
  // side arm from the neck to the condenser
  const sx = fx + 20, sy = fy - 130;
  o.push(path(`M${sx},${sy - 8} L${sx + 120},${sy + 36}`, { w: 4 })); o.push(path(`M${sx},${sy + 12} L${sx + 114},${sy + 52}`, { w: 4 }));
  // condenser, drawn along a sloping axis
  const cx0 = sx + 112, cy0 = sy + 44, ang = 20;
  o.push(`<g transform="translate(${cx0} ${cy0}) rotate(${ang})">`);
  o.push(`<rect x="0" y="-12" width="380" height="24" fill="#ffffff" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(`<rect x="50" y="-26" width="270" height="52" fill="#d4e6f6" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(`<rect x="50" y="-9" width="270" height="18" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(`<line x1="290" y1="26" x2="290" y2="46" stroke="${C.ink}" stroke-width="5"/>`);
  o.push(`<line x1="80" y1="-26" x2="80" y2="-46" stroke="${C.ink}" stroke-width="5"/>`);
  o.push('</g>');
  // water in at the bottom end, out at the top end (positions follow the rotation)
  const rad = (ang * Math.PI) / 180, R = (x, y) => [Math.round(cx0 + x * Math.cos(rad) - y * Math.sin(rad)), Math.round(cy0 + x * Math.sin(rad) + y * Math.cos(rad))];
  const [ix, iy] = R(290, 50), [ox, oy] = R(80, -50), [ex, ey] = R(380, 0);
  o.push(arrow(ix + 8, iy + 44, ix, iy + 4, { color: C.blue, marker: 'ah', w: 3.5 }));
  o.push(arrow(ox, oy - 4, ox - 6, oy - 44, { color: C.blue, marker: 'ah', w: 3.5 }));
  o.push(t(ix - 14, iy + 52, 'Water in (bottom)', { size: 15, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(ox + 10, oy - 30, 'Water out (top)', { size: 15, weight: 700, fill: C.blue }));
  // receiver
  const rx = ex - 10, ry = ey + 56;
  o.push(arrow(ex, ey + 6, ex, ry - 6, { color: C.ink, w: 3 }));
  o.push(`<rect x="${rx - 40}" y="${ry + 30}" width="100" height="56" fill="#e6eef6"/>`);
  o.push(path(`M${rx - 40},${ry} L${rx - 40},${ry + 86} L${rx + 60},${ry + 86} L${rx + 60},${ry}`, { w: 4 }));
  o.push(t(rx + 70, ry + 62, 'Distillate', { size: 15, weight: 700 }));
  o.push(line(284, 408, fx + 26, fy + 44, C.muted, 1.5)); o.push(t(288, 414, 'granules', { size: 14, weight: 700 }));
  // labels
  o.push(t(236, 150, 'Thermometer bulb at the side arm', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(236, 174, 'measures the vapour that is distilling', { size: 14.5 }));
  o.push(t(70, 538, 'Anti-bumping granules for smooth boiling', { size: 14.5 }));
  return finish(o, 570, 'Simple distillation', ['Simple distillation separates a pure solvent from a solution. Condenser water enters at the bottom so the condenser fills completely with cold water. Use fractional distillation, not simple distillation, for ethanol and water.']);
}
export const figures = [{
  name: '01-simple-distillation', after: '### Simple distillation', notesAfter: '## Distillation: the reasons',
  check: ['thermometer', 'condenser', 'bottom'], svg: fig(),
  alt: 'Simple distillation apparatus. A flask of boiling solution is heated from below. A thermometer in the neck has its bulb level with the side arm, so it measures the temperature of the vapour that is distilling. The side arm leads to a sloping condenser with cooling water entering at the bottom end and leaving at the top end, so the condenser fills completely with cold water. Condensed liquid, the distillate, drips into a beaker at the lower end of the condenser.',
  caption: 'Simple distillation: thermometer bulb at the side arm; water in at the bottom of the condenser, out at the top.' }];
