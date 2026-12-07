// Figure for OxfordAQA A-level Chemistry 9620 3.1.6.2 Maxwell-Boltzmann distribution: labelled single curve.
import { C, t, tc, rect, finish, path, ax, dash, mbCurve } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-6-2';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 520, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 130, y0 = 540, W = 660, H = 330, a = 0.15, ea = 0.55;
  const m = mbCurve(x0, y0, W, H, a);
  o.push(`<path d="${m.tail(ea)}" fill="${C.tealDark}" fill-opacity="0.55"/>`);
  o.push(path(m.line(), { w: 4 }));
  ax(o, x0, y0, W + 40, 380, 'Energy', 'Number of molecules');
  // most probable energy (peak at u = a) and mean energy (u = 2a)
  o.push(dash(m.X(a), y0, m.X(a), m.Y(a), C.ink, 2.5));
  o.push(tc(m.X(a), y0 + 28, 'most probable', { size: 16, weight: 700 }));
  o.push(dash(m.X(2 * a), y0, m.X(2 * a), m.Y(2 * a), C.rust, 2.5));
  o.push(tc(m.X(2 * a), y0 + 28, 'mean', { size: 16, weight: 700, fill: C.rust }));
  o.push(dash(m.X(ea), y0, m.X(ea), m.Y(ea) - 60, C.ink, 2.5));
  o.push(tc(m.X(ea), y0 + 28, 'Eₐ', { size: 18, weight: 700 }));
  o.push(t(m.X(ea) + 14, m.Y(ea) - 70, 'area beyond Eₐ: molecules', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(m.X(ea) + 14, m.Y(ea) - 50, 'with energy ≥ Eₐ', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(m.X(0.0) + 20, 170, 'Starts at the origin: no molecules', { size: 15 }));
  o.push(t(m.X(0.0) + 20, 190, 'have zero energy', { size: 15 }));
  o.push(t(m.X(0.78), m.Y(0.78) - 70, 'Tail approaches the axis', { size: 15 }));
  o.push(t(m.X(0.78), m.Y(0.78) - 50, 'but never meets it', { size: 15 }));
  o.push(t(m.X(0.34), 215, 'Area under the curve = total', { size: 15, weight: 700 }));
  o.push(t(m.X(0.34), 235, 'number of molecules', { size: 15, weight: 700 }));
  return finish(o, 630, 'Maxwell–Boltzmann distribution', ['Number of molecules against energy for a gas at one temperature: skewed right, the mean lies to the right of the peak, and Eₐ is a vertical line in the tail.']);
}
export const figures = [{ name: '01-labelled-curve', after: '## Why each feature is there', svg: fig(),
  alt: 'Maxwell-Boltzmann curve of number of molecules against energy. The curve starts at the origin, has a single peak at the most probable energy, has a mean energy to the right of the peak, and a long tail that approaches the axis without meeting it. A vertical line marks the activation energy and the area to its right is shaded to show molecules with energy at least equal to the activation energy.',
  caption: 'Maxwell–Boltzmann curve: area under it is the total number of molecules; the shaded area beyond Eₐ is the molecules able to react.' }];
