// AQA GCSE Physics 8463, Pressure and pressure differences in fluids (4.5.5). p = F / A: same force, small and large areas.
import { svg, panel, t, arrow } from '../style.mjs';
import { C } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-pressure-and-pressure-differences-in-fluids';

function pressure() {
  const o = [];
  const gy = 330;
  const side = (cx, w, title, col, note1, note2, strong) => {
    let s = panel(cx - 200, 110, 400, 340);
    s += t(cx, 145, title, { size: 20, weight: 700, anchor: 'middle', fill: col });
    s += `<rect x="${cx - 200 + 20}" y="${gy}" width="360" height="40" fill="${C.rock}" stroke="${C.ink}" stroke-width="3"/>`;
    s += `<rect x="${cx - w / 2}" y="${gy - 60}" width="${w}" height="60" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>`;
    s += arrow(cx, gy - 130, cx, gy - 64, { color: C.blue, w: 5 });
    s += t(cx + 16, gy - 100, 'F', { size: 24, weight: 700, fill: C.blue });
    s += `<line x1="${cx - w / 2}" y1="${gy + 56}" x2="${cx + w / 2}" y2="${gy + 56}" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
    s += t(cx, gy + 84, 'area A', { size: 17, weight: 700, anchor: 'middle' });
    s += t(cx, gy + 106, note1, { size: 16, weight: 700, anchor: 'middle', fill: col });
    return s;
  };
  o.push(side(230, 50, 'Small area', C.rust, 'larger pressure'));
  o.push(side(670, 240, 'Large area', C.tealDark, 'smaller pressure'));
  o.push(t(230, 170, 'knife edge, drawing pin,', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(230, 188, 'stiletto heel', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(670, 170, 'snowshoe, tractor tyre,', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(670, 188, 'wide rucksack strap', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(panel(40, 470, 820, 110));
  o.push(t(60, 508, 'p = F ÷ A', { size: 24, weight: 700, fill: C.tealDark }));
  o.push(t(230, 508, 'pressure (Pa) = force normal to the surface (N) ÷ area (m²);  1 Pa = 1 N/m²', { size: 16 }));
  o.push(t(60, 546, 'Same force, smaller area: larger pressure.  Same force, larger area: smaller pressure.', { size: 16, weight: 700 }));
  o.push(t(60, 570, 'Fluid pressure acts normal (at right angles) to every surface it touches, in every direction.', { size: 15, fill: C.muted }));
  return svg(900, 610, 'Pressure: force and area', o.join('\n'));
}

export const figures = [
  { name: '01-force-and-area', after: '## 4.5.5.1.1 Pressure and p = F/A', svg: pressure(),
    alt: 'The same force F pressing a block with a small area and a block with a large area onto a surface. The small area gives a larger pressure, as with a knife edge or drawing pin; the large area gives a smaller pressure, as with snowshoes or a tractor tyre. Pressure p equals force F divided by area A, in pascals, and acts normal to the surface.',
    caption: 'p = F ÷ A: the same force on a smaller area gives a larger pressure.' },
];
